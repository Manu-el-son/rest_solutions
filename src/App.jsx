import React, { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import Loader from './components/Loader.jsx';
import Header from './components/Header.jsx';
import Experience from './components/Experience.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [ready, setReady] = useState(false);

  // Smooth inertial scrolling (skipped for reduced-motion users)
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
    window.__lenis = lenis;
    lenis.stop();
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  const onDone = useCallback(() => {
    setReady(true);
    window.__lenis?.start();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', !ready);
    document.documentElement.classList.toggle('is-ready', ready);
  }, [ready]);

  return (
    <>
      <Loader onDone={onDone} />
      <Header />
      <main>
        <Experience />
        <HowItWorks />
        <Footer />
      </main>
    </>
  );
}
