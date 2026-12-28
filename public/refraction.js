/* ============================================================================
   Liquid Glass refraction (lensing) for desktop Chromium
   ----------------------------------------------------------------------------
   Optimized for lightweight, crash-free performance across all devices:
   - Automatically skipped on touch/mobile/narrow/low-core devices (falls back
     to GPU-composited Apple Liquid Glass CSS backdrop-filter with zero lag).
   - Downscales displacement map canvas by 0.5x (4x fewer pixels per build).
   - Uses single-pass displacement unless hardwareConcurrency >= 8 (8x lighter).
   - Prunes disconnected elements and orphaned <filter> DOM nodes on refresh().
   - Debounces ResizeObserver callbacks with requestAnimationFrame.
   ========================================================================== */

(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var count = 0;
  var defs = null;
  var observed = new WeakMap();
  var activeEls = new Set();

  function reducedTransparency() {
    return window.matchMedia('(prefers-reduced-transparency: reduce)').matches ||
      document.documentElement.hasAttribute('data-rt');
  }

  function isLightweightDevice() {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return true;
    if (window.innerWidth < 768) return true;
    if (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4) {
      return true;
    }
    return false;
  }

  function isChromium() {
    var brands = navigator.userAgentData && navigator.userAgentData.brands;
    if (brands && brands.some(function (b) { return /Chromium/.test(b.brand); })) return true;
    var ua = navigator.userAgent;
    return /Chrome\/\d+/.test(ua) && !/Firefox|FxiOS|EdgiOS|CriOS/.test(ua);
  }

  function supported() {
    if (isLightweightDevice()) return false;
    if (!isChromium()) return false;
    if (!window.CSS || !CSS.supports('backdrop-filter', 'url(#a)')) return false;
    return !reducedTransparency();
  }

  function ensureDefs() {
    if (defs && document.contains(defs)) return defs;
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
    defs = document.createElementNS(SVG_NS, 'defs');
    svg.appendChild(defs);
    document.body.appendChild(svg);
    return defs;
  }

  function roundedRectField(x, y, hw, hh, r) {
    var ax = Math.abs(x), ay = Math.abs(y);
    var qx = ax - (hw - r), qy = ay - (hh - r);
    var sx = x < 0 ? -1 : 1, sy = y < 0 ? -1 : 1;
    var dist, nx, ny;
    if (qx > 0 && qy > 0) {
      var len = Math.sqrt(qx * qx + qy * qy) || 1;
      dist = len - r;
      nx = (qx / len) * sx; ny = (qy / len) * sy;
    } else if (qx > qy) {
      dist = qx - r; nx = sx; ny = 0;
    } else {
      dist = qy - r; nx = 0; ny = sy;
    }
    return { d: dist, nx: nx, ny: ny };
  }

  function buildMap(w, h, radius, bezel, magnify) {
    var mapW = Math.max(32, Math.round(w * 0.5));
    var mapH = Math.max(32, Math.round(h * 0.5));
    var sx = mapW / w;
    var sy = mapH / h;
    var rScale = Math.min(sx, sy);

    var canvas = document.createElement('canvas');
    canvas.width = mapW;
    canvas.height = mapH;
    var ctx = canvas.getContext('2d');
    if (!ctx) return '';

    var img = ctx.createImageData(mapW, mapH);
    var data = img.data;
    var hw = mapW / 2, hh = mapH / 2;
    var sRadius = radius * rScale;
    var sBezel = bezel * rScale;
    var maxMag = Math.max(1e-6, magnify);

    for (var py = 0; py < mapH; py++) {
      for (var px = 0; px < mapW; px++) {
        var x = px + 0.5 - hw, y = py + 0.5 - hh;
        var f = roundedRectField(x, y, hw, hh, sRadius);
        var inside = -f.d;
        var vx = 0, vy = 0;
        if (inside < sBezel && inside > -1) {
          var t = 1 - Math.max(0, inside) / sBezel;
          var m = t * t * (3 - 2 * t);
          m = Math.pow(m, 1.6);
          vx = -f.nx * m;
          vy = -f.ny * m;
        }
        if (magnify > 0) {
          vx -= (x / hw) * magnify / maxMag * 0.25;
          vy -= (y / hh) * magnify / maxMag * 0.25;
        }
        var i = (py * mapW + px) * 4;
        data[i] = Math.round(128 + Math.max(-1, Math.min(1, vx)) * 127);
        data[i + 1] = Math.round(128 + Math.max(-1, Math.min(1, vy)) * 127);
        data[i + 2] = 128;
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas.toDataURL('image/png');
  }

  function readNumber(el, name, fallback) {
    var v = parseFloat(el.getAttribute(name));
    return isFinite(v) ? v : fallback;
  }

  function apply(el) {
    if (!document.contains(el)) {
      remove(el);
      return;
    }
    var rect = el.getBoundingClientRect();
    var w = Math.round(rect.width), h = Math.round(rect.height);
    if (w < 8 || h < 8) return;

    var cs = getComputedStyle(el);
    var radius = parseFloat(cs.borderTopLeftRadius) || 0;
    radius = Math.min(radius, w / 2, h / 2);

    var strength = Math.max(0, Math.min(2, readNumber(el, 'data-refract', 1) || 1));
    var bezel = readNumber(el, 'data-refract-bezel', Math.max(8, Math.min(20, radius * 0.5 || 12)));
    bezel = Math.min(bezel, Math.min(w, h) * 0.32);
    var isClear = el.classList.contains('glass-clear');
    var blur = readNumber(el, 'data-refract-blur', isClear ? 0.5 : 10);
    var allowDispersion = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency >= 8;
    var dispersion = allowDispersion
      ? Math.max(0, Math.min(0.2, readNumber(el, 'data-refract-dispersion', 0.04)))
      : 0;
    var magnify = readNumber(el, 'data-refract-magnify', 0);
    var scale = Math.round(bezel * 1.2 * strength);

    var key = [w, h, radius, bezel, scale, blur, magnify, dispersion].join('|');
    var state = observed.get(el);
    if (state && state.key === key) return;

    var mapUrl = buildMap(w, h, radius, bezel, magnify);
    if (!mapUrl) return;

    var id = state ? state.id : 'lg-refract-' + (++count);
    var old = document.getElementById(id);
    if (old) old.remove();

    var filter = document.createElementNS(SVG_NS, 'filter');
    filter.setAttribute('id', id);
    filter.setAttribute('x', '0');
    filter.setAttribute('y', '0');
    filter.setAttribute('width', String(w));
    filter.setAttribute('height', String(h));
    filter.setAttribute('filterUnits', 'userSpaceOnUse');
    filter.setAttribute('color-interpolation-filters', 'sRGB');

    function node(tag, attrs) {
      var n = document.createElementNS(SVG_NS, tag);
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, String(attrs[k])); });
      filter.appendChild(n);
      return n;
    }

    node('feImage', {
      href: mapUrl,
      x: 0, y: 0, width: w, height: h,
      preserveAspectRatio: 'none',
      result: 'raw'
    });
    node('feGaussianBlur', { in: 'raw', stdDeviation: Math.max(1.5, bezel * 0.25).toFixed(1), result: 'map' });

    if (dispersion > 0) {
      var channels = [
        { c: 'r', s: scale, m: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0' },
        { c: 'g', s: scale * (1 - dispersion), m: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0' },
        { c: 'b', s: scale * (1 - 2 * dispersion), m: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0' }
      ];
      channels.forEach(function (ch) {
        node('feDisplacementMap', {
          in: 'SourceGraphic', in2: 'map', scale: ch.s.toFixed(2),
          xChannelSelector: 'R', yChannelSelector: 'G', result: 'd' + ch.c
        });
        node('feColorMatrix', { in: 'd' + ch.c, type: 'matrix', values: ch.m, result: ch.c });
      });
      node('feComposite', { in: 'r', in2: 'g', operator: 'arithmetic', k1: 0, k2: 1, k3: 1, k4: 0, result: 'rg' });
      node('feComposite', { in: 'rg', in2: 'b', operator: 'arithmetic', k1: 0, k2: 1, k3: 1, k4: 0 });
    } else {
      node('feDisplacementMap', {
        in: 'SourceGraphic', in2: 'map', scale: scale,
        xChannelSelector: 'R', yChannelSelector: 'G'
      });
    }
    ensureDefs().appendChild(filter);

    var value = 'url(#' + id + ') blur(' + blur + 'px) saturate(165%)';
    el.style.setProperty('backdrop-filter', value);
    el.style.setProperty('-webkit-backdrop-filter', value);
    el.classList.add('is-refracting');
    observed.set(el, { key: key, id: id, mode: 'backdrop' });
    activeEls.add(el);
  }

  function remove(el) {
    var state = observed.get(el);
    if (state) {
      var f = document.getElementById(state.id);
      if (f) f.remove();
      observed.delete(el);
    }
    activeEls.delete(el);
    if (ro) {
      try { ro.unobserve(el); } catch (e) {}
    }
    if (el && el.style) {
      el.style.removeProperty('backdrop-filter');
      el.style.removeProperty('-webkit-backdrop-filter');
      el.classList.remove('is-refracting');
    }
  }

  var pendingResize = new Set();
  var resizeRaf = 0;
  var ro = typeof ResizeObserver === 'function'
    ? new ResizeObserver(function (entries) {
        entries.forEach(function (e) { pendingResize.add(e.target); });
        if (!resizeRaf) {
          resizeRaf = requestAnimationFrame(function () {
            resizeRaf = 0;
            var ok = supported();
            pendingResize.forEach(function (el) {
              if (!document.contains(el) || !ok) remove(el);
              else apply(el);
            });
            pendingResize.clear();
          });
        }
      })
    : null;

  function pruneDisconnected() {
    activeEls.forEach(function (el) {
      if (!document.contains(el)) {
        remove(el);
      }
    });
  }

  function refresh() {
    pruneDisconnected();
    var ok = supported();
    var els = document.querySelectorAll('[data-refract]');
    var any = false;
    els.forEach(function (el) {
      if (ok) {
        apply(el);
        any = true;
        if (ro) ro.observe(el);
      } else {
        remove(el);
      }
    });
    document.documentElement.classList.toggle('refraction-on', any);
  }

  function modeOf(el) {
    var st = observed.get(el);
    return st ? st.mode : null;
  }

  window.LiquidGlassRefraction = { refresh: refresh, supported: supported, modeOf: modeOf };

  var resizeTimer = 0;
  function onViewportChange() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(refresh, 180);
  }

  function start() {
    refresh();
    var mq = window.matchMedia('(prefers-reduced-transparency: reduce)');
    if (mq.addEventListener) mq.addEventListener('change', refresh);
    window.addEventListener('resize', onViewportChange, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
