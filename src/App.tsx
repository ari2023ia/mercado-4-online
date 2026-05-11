import { ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import CategoryClothing from './pages/CategoryClothing';
import CategoryElectronics from './pages/CategoryElectronics';
import CategoryRealEstate from './pages/CategoryRealEstate';
import PopularTrends from './pages/PopularTrends';
import SupportCenter from './pages/SupportCenter';
import Login from './pages/Login';
import Register from './pages/Register';

const PageWrapper = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="min-h-screen pt-20"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/categoria/ropa" element={<PageWrapper><CategoryClothing /></PageWrapper>} />
            <Route path="/categoria/electronica" element={<PageWrapper><CategoryElectronics /></PageWrapper>} />
            <Route path="/categoria/inmuebles" element={<PageWrapper><CategoryRealEstate /></PageWrapper>} />
            <Route path="/tendencias" element={<PageWrapper><PopularTrends /></PageWrapper>} />
            <Route path="/soporte" element={<PageWrapper><SupportCenter /></PageWrapper>} />
            <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
            <Route path="/registro" element={<PageWrapper><Register /></PageWrapper>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
