import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Conectividad from './pages/Conectividad';
import Cloud from './pages/Cloud';
import Contacto from './pages/Contacto';

function App() {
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
