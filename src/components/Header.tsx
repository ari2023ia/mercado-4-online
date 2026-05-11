import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu, X, Landmark, Smartphone, Shirt, Flame, HelpCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ropa', path: '/categoria/ropa', icon: <Shirt size={18} /> },
    { name: 'Electrónica', path: '/categoria/electronica', icon: <Smartphone size={18} /> },
    { name: 'Inmuebles', path: '/categoria/inmuebles', icon: <Landmark size={18} /> },
    { name: 'Populares', path: '/tendencias', icon: <Flame size={18} /> },
    { name: 'Soporte', path: '/soporte', icon: <HelpCircle size={18} /> },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-brand-accent p-1.5 rounded-lg text-white group-hover:scale-110 transition-transform">
            <ShoppingBag size={24} />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-brand-primary">
            GlobalMark
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-brand-accent flex items-center gap-1.5 ${
                location.pathname === link.path ? 'text-brand-accent' : 'text-brand-secondary'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 text-brand-secondary hover:text-brand-accent transition-colors">
            <Search size={22} />
          </button>
          <Link 
            to="/login" 
            className="hidden md:flex items-center gap-2 text-sm font-semibold bg-brand-accent text-white px-5 py-2.5 rounded-full hover:bg-blue-700 transition-all hover:shadow-lg active:scale-95"
          >
            <User size={18} />
            Acceso
          </Link>
          <button 
            className="md:hidden p-2 text-brand-secondary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-base font-medium flex items-center gap-3 p-2 rounded-lg ${
                    location.pathname === link.path ? 'bg-blue-50 text-brand-accent' : 'text-brand-secondary'
                  }`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              ))}
              <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 p-3 bg-brand-accent text-white rounded-xl font-bold"
              >
                <User size={18} />
                Iniciar Sesión
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
