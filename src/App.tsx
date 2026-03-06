import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect, useLayoutEffect, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { AnimatePresence, motion } from 'framer-motion';

import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Conectividad from './pages/Conectividad';
import Cloud from './pages/Cloud';
import Contacto from './pages/Contacto';
import Nosotros from './pages/Nosotros';
import CallCenter from './pages/CallCenter';
import CentralVirtual from './pages/CentralVirtual';
import Infraestructura from './pages/Infraestructura';
import IzziChat from './pages/IzziChat';
import SoporteTecnico from './pages/SoporteTecnico';
import { HelmetProvider } from 'react-helmet-async';
import { SplashScreen } from './components/ui/SplashScreen';


function PageTransition({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onAnimationStart={(definition) => {
        // As soon as the new page starts entering, forcefully reset scroll
        if (definition === "animate") {
          window.scrollTo(0, 0);
          if ((window as any).lenis) {
            (window as any).lenis.scrollTo(0, { immediate: true, force: true });
          }
        }
      }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => {
        window.scrollTo(0, 0);
        if ((window as any).lenis) {
          (window as any).lenis.scrollTo(0, { immediate: true, force: true });
        }
      }}
    >
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/call-center" element={<PageTransition><CallCenter /></PageTransition>} />
        <Route path="/central-virtual" element={<PageTransition><CentralVirtual /></PageTransition>} />
        <Route path="/soporte-tecnico" element={<PageTransition><SoporteTecnico /></PageTransition>} />
        <Route path="/infraestructura" element={<PageTransition><Infraestructura /></PageTransition>} />
        <Route path="/conectividad" element={<PageTransition><Conectividad /></PageTransition>} />
        <Route path="/cloud" element={<PageTransition><Cloud /></PageTransition>} />
        <Route path="/contacto" element={<PageTransition><Contacto /></PageTransition>} />
        <Route path="/nosotros" element={<PageTransition><Nosotros /></PageTransition>} />
        <Route path="/izzichat" element={<PageTransition><IzziChat /></PageTransition>} />
        <Route path="/404" element={<PageTransition><div className="min-h-screen flex items-center justify-center text-2xl font-display font-bold text-slate-800">404 - Página no encontrada</div></PageTransition>} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08 });
    (window as any).lenis = lenis;
    let animationFrameId: number;

    const raf = (time: number) => {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    };
    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
      delete (window as any).lenis;
    };
  }, []);

  useEffect(() => {
    // Escuchar cuando el DOM e imágenes iniciales terminan de cargar
    const handleLoad = () => setIsLoaded(true);
    if (document.readyState === 'complete') {
      setTimeout(handleLoad, 100);
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter>
        {showSplash && (
          <SplashScreen
            isReady={isLoaded}
            onComplete={() => setShowSplash(false)}
          />
        )}

        {/* ALWAYS mount Layout so React loads it and browser fetches its assets in the background */}
        <Layout>
          <AnimatedRoutes />
        </Layout>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
