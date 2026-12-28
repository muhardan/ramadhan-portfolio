import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SnapshotsStrip } from './components/SnapshotsStrip';
import { ProjectsSection } from './components/ProjectsSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ExperienceCertsSection } from './components/ExperienceCertsSection';
import { ContactFooter } from './components/ContactFooter';
import { ScrollProgress } from './components/MotionPrimitives';
import { PageWatermark } from './components/WatermarkOverlay';
import { ScrollTopGlassButton } from './components/LiquidGlass';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden="true" className="liquid-ambient-field" />
      <div aria-hidden="true" className="lg-scroll-edge" />
      <PageWatermark />
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#0A5C4B] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Lewati ke konten utama
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="konten-utama">
        <Hero />
        <SnapshotsStrip />
        <ProjectsSection />
        <CapabilitiesSection />
        <ExperienceCertsSection />
      </main>
      <ContactFooter />
      <ScrollTopGlassButton />
    </MotionConfig>
  );
}

export default App;
