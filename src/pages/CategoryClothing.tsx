import { Search, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';
import ProductCard from '../components/common/ProductCard';

export default function CategoryClothing() {
  const products = [
    { id: 1, name: 'Chaqueta Denim Vintage', price: '45.00€', badge: 'Nuevo', img: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?auto=format&fit=crop&q=80&w=800' },
    { id: 2, name: 'Vestido Lino Verano', price: '32.90€', badge: 'Rebajado', img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800' },
    { id: 3, name: 'Botas Cuero Premium', price: '89.00€', badge: 'Top Ventas', img: 'https://images.unsplash.com/photo-1520639889413-5d5596e1f112?auto=format&fit=crop&q=80&w=800' },
    { id: 4, name: 'Sombrero Panamá', price: '24.00€', img: 'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&q=80&w=800' },
    { id: 5, name: 'Camiseta Algodón Orgánico', price: '19.95€', img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800' },
    { id: 6, name: 'Pantalones Cargo', price: '39.00€', img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800' },
  ];

  const filters = ['Talla', 'Color', 'Material', 'Marca', 'Estado'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div className="space-y-6">
        <nav className="text-xs font-bold uppercase tracking-widest text-gray-400 flex gap-2">
          <span>Inicio</span> / <span className="text-brand-accent">Moda y Ropa</span>
        </nav>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="font-display text-5xl font-bold">Moda & Estilo</h1>
            <p className="text-brand-secondary max-w-md">Descubre las últimas tendencias en ropa, calzado y accesorios de segunda mano y nuevos.</p>
          </div>
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="Buscar en Moda"
              className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-brand-accent outline-none transition-all shadow-sm"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-xl text-sm font-bold border border-gray-200">
            <Filter size={16} />
            Filtros
          </div>
          {filters.map((f, i) => (
            <button key={i} className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 rounded-xl text-sm font-medium transition-colors border border-transparent">
              {f}
              <ChevronDown size={14} className="text-gray-400" />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 font-medium text-sm text-brand-secondary">
          <SlidersHorizontal size={16} />
          <span>Ordenar por: <span className="text-brand-primary font-bold">Más Recientes</span></span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} category="Moda" />
        ))}
      </div>

      <div className="flex justify-center pt-8">
        <button className="px-10 py-4 bg-white border-2 border-brand-accent text-brand-accent font-bold rounded-2xl hover:bg-brand-accent hover:text-white transition-all shadow-sm">
          Cargar más productos
        </button>
      </div>
    </div>
  );
}
