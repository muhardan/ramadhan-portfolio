interface DocumentWatermarkProps {
  label?: string;
  dense?: boolean;
  protectedCert?: boolean;
}

export function PageWatermark() {
  const tile = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="220" viewBox="0 0 380 220">
      <g transform="rotate(-24 190 110)" fill="#0C1211" font-family="system-ui, sans-serif" font-size="13" font-weight="600" letter-spacing="3.2">
        <text x="20" y="112">MUHAMMAD RAMADHAN · PORTFOLIO</text>
      </g>
    </svg>`
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 select-none opacity-[0.032]"
      style={{
        backgroundImage: `url("data:image/svg+xml,${tile}")`,
        backgroundRepeat: 'repeat',
      }}
    />
  );
}

export function DocumentWatermark({
  label = '© Muhammad Ramadhan · Dokumentasi Asli',
  dense = false,
  protectedCert = false,
}: DocumentWatermarkProps) {
  const pattern = encodeURIComponent(
    protectedCert
      ? `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="170" viewBox="0 0 320 170">
          <g transform="rotate(-24 160 85)" fill="#0C1211" stroke="#FFFFFF" stroke-width="1.2" paint-order="stroke" font-family="system-ui, sans-serif" font-size="12" font-weight="800" letter-spacing="1.8">
            <text x="12" y="88">MUHAMMAD RAMADHAN · HANYA PRATINJAU</text>
          </g>
        </svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="160" viewBox="0 0 260 160">
          <g transform="rotate(-26 130 80)" fill="#0C1211" stroke="#FFFFFF" stroke-width="0.4" paint-order="stroke" font-family="system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="2">
            <text x="14" y="84">MUHAMMAD RAMADHAN</text>
          </g>
        </svg>`
  );

  const centerStamp = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="240" viewBox="0 0 640 240">
      <g transform="rotate(-18 320 120)" text-anchor="middle" font-family="system-ui, sans-serif">
        <text x="320" y="122" fill="#0C1211" stroke="#FFFFFF" stroke-width="3" paint-order="stroke" font-size="42" font-weight="900" letter-spacing="5">MUHAMMAD RAMADHAN</text>
        <text x="320" y="156" fill="#0C1211" stroke="#FFFFFF" stroke-width="2" paint-order="stroke" font-size="14" font-weight="700" letter-spacing="4">HANYA PRATINJAU · DILARANG MENGUNDUH</text>
      </g>
    </svg>`
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div
        className={`absolute inset-0 ${
          protectedCert ? 'opacity-[0.28]' : dense ? 'opacity-[0.14]' : 'opacity-[0.08]'
        }`}
        style={{
          backgroundImage: `url("data:image/svg+xml,${pattern}")`,
          backgroundRepeat: 'repeat',
        }}
      />
      {protectedCert && (
        <div
          className="absolute inset-0 flex items-center justify-center opacity-[0.22]"
          style={{
            backgroundImage: `url("data:image/svg+xml,${centerStamp}")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            backgroundSize: 'min(92%, 640px) auto',
          }}
        />
      )}
      <div className="glass-clear-dark absolute right-2.5 bottom-2.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.02em] text-white/95">
        <span className="relative z-10">{label}</span>
      </div>
    </div>
  );
}
