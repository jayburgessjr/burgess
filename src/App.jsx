import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './index.css';

import Nav from './components/Nav';
import Cursor from './components/Cursor';
import Footer from './components/Footer';

// Home page sections
import Hero from './sections/Hero';
import Marquee from './sections/Marquee';
import About from './sections/About';
import Services from './sections/Services';
import GoodFit from './sections/GoodFit';
import WhoWeServe from './sections/WhoWeServe';
import Results from './sections/Results';
import Process from './sections/Process';
import Perspective from './sections/Perspective';
import Pricing from './sections/Pricing';
import CTA from './sections/CTA';

// Standalone pages
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import PricingPage from './pages/PricingPage';

function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => el.classList.remove('visible'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

function HomePage() {
  return (
    <main>
      <Hero />
      <Marquee />
      <About />
      <div className="divider" />
      <Services />
      <div className="divider" />
      <GoodFit />
      <div className="divider" />
      <WhoWeServe />
      <Results />
      <Process />
      <Perspective />
      <Pricing />
      <CTA />
    </main>
  );
}

export default function App() {
  return (
    <Router>
      <Cursor />
      <Nav />
      <ScrollReveal />
      <Routes>
        <Route path="/"         element={<HomePage />} />
        <Route path="/about"    element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/pricing"  element={<PricingPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}
