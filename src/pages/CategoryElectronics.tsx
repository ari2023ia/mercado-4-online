import { Search, Filter, SlidersHorizontal, ChevronDown, Cpu, Battery, Wifi } from 'lucide-react';
import ProductCard from '../components/common/ProductCard';

export default function CategoryElectronics() {
  const products = [
    { id: 1, name: 'MacBook Air M2 2023', price: '950.00€', badge: 'Premium', img: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&q=80&w=800' },
    { id: 2, name: 'Sony PlayStation 5 Slim', price: '420.00€', badge: 'Garantía', img: 'https://images.unsplash.com/photo-1606813907291-d86ebb947427?auto=format&fit=crop&q=80&w=800' },
    { id: 3, name: 'iPhone 15 Pro Max 256GB', price: '1050.00€', badge: 'Impecable', img: 'https://images.unsplash.com/photo-1695048133142-1a20484d256e?auto=format&fit=crop&q=80&w=800' },
    { id: 4, name: 'AirPods Pro 2nd Gen', price: '180.00€', img: 'https://images.unsplash.com/photo-1588423770574-d46797cc24a3?auto=format&fit=crop&q=80&w=800' },
    { id: 5, name: 'Fujifilm X-T5 Mirrorless', price: '1400.00€', img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800' },
    { id: 6, name: 'Monitor LG Ultrawide 34"', price: '320.00€', img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800' },
  ];

  const specFilters = [
    { name: 'Garantía', icon: <Wifi size={14} /> },
    { name: 'Estado Batería', icon: <Battery size={14} /> },
    { name: 'Procesador', icon: <Cpu size={14} /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div className="space-y-6">
        <nav className="text-xs font-bold uppercase tracking-widest text-gray-400 flex gap-2">
          <span>Inicio</span> / <span className="text-brand-accent">Electrónica</span>
        </nav>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="font-display text-5xl font-bold">Tech & Gadgets</h1>
            <p className="text-brand-secondary max-w-md">La mejor tecnología revisada y garantizada. Desde ordenadores hasta consolas y fotografía.</p>
          </div>
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="Buscar en Electrónica"
              className="w-full bg-slate-900 text-white placeholder:text-gray-500 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-brand-accent outline-none transition-all shadow-xl"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {specFilters.map((f, i) => (
          <button key={i} className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-xl text-sm font-bold border border-gray-100 shadow-sm hover:shadow-md transition-all">
            {f.icon}
            {f.name}
          </button>
        ))}
        <div className="h-4 w-px bg-gray-200 mx-2 hidden md:block" />
        <button className="text-sm font-bold text-brand-accent">Borrar filtros</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} category="Electrónica" />
        ))}
      </div>
    </div>
  );
}
