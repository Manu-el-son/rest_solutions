import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import Loader from './components/Loader.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Business from './pages/Business.jsx';
import Company from './pages/Company.jsx';
import CaseStudies from './pages/CaseStudies.jsx';
import Contact from './pages/Contact.jsx';
import Product from './pages/Product.jsx';
import NotFound from './pages/NotFound.jsx';
import { has, gsomi } from './content/products.js';

const TITLES = {
  '/': 'REST Solutions · Automation, IoT & intelligent security in Ghana',
  '/business': 'Business · REST Solutions',
  '/company': 'Company · REST Solutions',
  '/case-studies': 'Case Studies · REST Solutions',
  '/contact': 'Get in Touch · REST Solutions',
  '/products/has': 'HAS · Hotel Accountability System · REST Solutions',
  '/products/gsomi': 'GSOMI · Guard & Security Operations · REST Solutions',
};

/** Jump to top (or to a #section) on every route change, and set the tab title. */
function RouteEffects() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    document.title = TITLES[pathname] || 'REST Solutions';
    document.documentElement.dataset.route = pathname === '/' ? 'home' : 'page';
  }, [pathname]);
  return null;
}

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
    <HashRouter>
      <RouteEffects />
      <Loader onDone={onDone} />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/business" element={<Business />} />
          <Route path="/company" element={<Company />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products/has" element={<Product data={has} />} />
          <Route path="/products/gsomi" element={<Product data={gsomi} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </main>
    </HashRouter>
  );
}
