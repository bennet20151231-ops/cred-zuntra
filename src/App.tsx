import { useEffect } from 'react';
import Lenis from 'lenis';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import NeoPopShowcase from './components/NeoPopShowcase';
import TrustStats from './components/TrustStats';
import Security from './components/Security';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-cred-black text-cred-white overflow-x-hidden">
      <Hero />
      <About />
      <Features />
      <NeoPopShowcase />
      <TrustStats />
      <Security />
      <Footer />
    </div>
  );
}
