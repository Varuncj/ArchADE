import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Projects from '../components/Projects';
import Gallery from '../components/Gallery';
import ContactFooter from '../components/ContactFooter';

export default function Home() {
  useEffect(() => {
    window.history.scrollRestoration = 'manual';

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    window.scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      window.history.scrollRestoration = 'auto';
    };
  }, []);

  return (
    <div className="bg-[#FAF8F5] text-[#1A1A1A] font-sans antialiased selection:bg-[#C8A97E] selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Services />
      <Gallery />
      <ContactFooter />
    </div>
  );
}
