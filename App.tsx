
import React, { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import Layout from './components/Layout';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import About from './pages/About';
import Contact from './pages/Contact';

const ScrollManager: React.FC<{ onScroll?: (progress: number) => void }> = ({ onScroll }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.5, // Slightly longer duration for cinematic feel
      lerp: 0.08, // Higher lerp for more immediate responsiveness, while maintaining smoothness
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Quint easing
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.8,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      
      // Update scroll progress
      if (onScroll) {
        const progress = lenis.progress;
        onScroll(progress);
      }
      
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Scroll to top on route change
    lenis.scrollTo(0, { immediate: true });

    return () => {
      lenis.destroy();
    };
  }, [pathname, onScroll]);

  return null;
};

const App: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  return (
    <Router>
      <ScrollManager onScroll={setScrollProgress} />
      
      {/* Neon Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-pink-500 via-white to-pink-500 z-[100] transition-transform duration-75 ease-out shadow-[0_0_15px_rgba(236,72,153,0.8)]"
        style={{ 
          width: '100%', 
          transformOrigin: 'left',
          transform: `scaleX(${scrollProgress})` 
        }}
      />

      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
