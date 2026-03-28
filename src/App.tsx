/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ScrapTrading from './pages/services/ScrapTrading';
import MachineryImport from './pages/services/MachineryImport';
import Clothing from './pages/services/Clothing';
import Merchandising from './pages/services/Merchandising';
import LeatherGoods from './pages/services/LeatherGoods';
import Electronics from './pages/services/Electronics';
import AgriCommodities from './pages/services/AgriCommodities';
import MetalScrap from './pages/services/MetalScrap';
import Furniture from './pages/services/Furniture';
import Career from './pages/Career';
import Contact from './pages/Contact';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col font-sans selection:bg-slate-200 selection:text-slate-900">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/scrap-trading" element={<ScrapTrading />} />
            <Route path="/services/machinery-import" element={<MachineryImport />} />
            <Route path="/services/clothing" element={<Clothing />} />
            <Route path="/services/merchandising" element={<Merchandising />} />
            <Route path="/services/leather-goods" element={<LeatherGoods />} />
            <Route path="/services/electronics" element={<Electronics />} />
            <Route path="/services/agri-commodities" element={<AgriCommodities />} />
            <Route path="/services/metal-scrap" element={<MetalScrap />} />
            <Route path="/services/furniture" element={<Furniture />} />
            <Route path="/career" element={<Career />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
