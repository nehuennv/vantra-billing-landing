import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Conectividad from './pages/Conectividad';
import Cloud from './pages/Cloud';
import Contacto from './pages/Contacto';

function App() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08 });
    const raf = (time: number) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/conectividad" element={<Conectividad />} />
          <Route path="/cloud" element={<Cloud />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
