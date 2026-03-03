import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Conectividad from './pages/Conectividad';
import Cloud from './pages/Cloud';
import Contacto from './pages/Contacto';
import Nosotros from './pages/Nosotros';
import { SplashScreen } from './components/ui/SplashScreen';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08 });
    const raf = (time: number) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <BrowserRouter>
      {showSplash && (
        <SplashScreen
          onStartFadeOut={() => setAppReady(true)}
          onComplete={() => setShowSplash(false)}
        />
      )}

      {appReady && (
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/conectividad" element={<Conectividad />} />
            <Route path="/cloud" element={<Cloud />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/nosotros" element={<Nosotros />} />
          </Routes>
        </Layout>
      )}
    </BrowserRouter>
  );
}

export default App;
