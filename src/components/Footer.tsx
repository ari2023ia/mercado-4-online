import { Link } from 'react-router-dom';
import { ShoppingBag, Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-brand-accent p-1.5 rounded-lg text-white">
                <ShoppingBag size={20} />
              </div>
              <span className="font-display font-bold text-lg tracking-tight">
                GlobalMark
              </span>
            </Link>
            <p className="text-brand-secondary text-sm leading-relaxed">
              La plataforma de marketplace líder para comprar y vender con total seguridad y confianza. Conectando personas y productos desde cualquier lugar.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="p-2 bg-gray-50 rounded-full text-gray-500 hover:text-brand-accent transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-gray-50 rounded-full text-gray-500 hover:text-brand-accent transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 bg-gray-50 rounded-full text-gray-500 hover:text-brand-accent transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 bg-gray-50 rounded-full text-gray-500 hover:text-brand-accent transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-6 font-display">Descubrir</h4>
            <ul className="space-y-4 text-sm font-medium text-brand-secondary">
              <li><Link to="/categoria/ropa" className="hover:text-brand-accent transition-colors">Moda y Ropa</Link></li>
              <li><Link to="/categoria/electronica" className="hover:text-brand-accent transition-colors">Electrónica</Link></li>
              <li><Link to="/categoria/inmuebles" className="hover:text-brand-accent transition-colors">Inmuebles</Link></li>
              <li><Link to="/tendencias" className="hover:text-brand-accent transition-colors">Lo más Popular</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-6 font-display">Soporte</h4>
            <ul className="space-y-4 text-sm font-medium text-brand-secondary">
              <li><Link to="/soporte" className="hover:text-brand-accent transition-colors">Centro de Ayuda</Link></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Cómo Vender</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Políticas de Envío</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Términos Legales</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-6 font-display">Contacto</h4>
            <ul className="space-y-4 text-sm font-medium text-brand-secondary">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-accent shrink-0" />
                <span>Paseo de la Castellana 259, Madrid, España</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-accent shrink-0" />
                <span>+34 900 123 456</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-accent shrink-0" />
                <span>contacto@globalmark.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            &copy; {currentYear} GlobalMark Marketplace. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-xs text-gray-400">
            <a href="#" className="hover:text-brand-accent transition-colors">Privacidad</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Cookies</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Accesibilidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
