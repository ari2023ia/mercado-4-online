import { Flame, Star, TrendingUp, Zap, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import ProductCard from '../components/common/ProductCard';

export default function PopularTrends() {
  const trends = [
    { id: 1, name: 'Vintage 90s Windbreaker', price: '45.00€', badge: 'En tendencia', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800' },
    { id: 2, name: 'Fujifilm X100V', price: '1.200€', badge: 'Muy buscado', img: 'https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?auto=format&fit=crop&q=80&w=800' },
    { id: 3, name: 'Air Jordan 1 Retro', price: '190.00€', badge: 'Sold Out Pronto', img: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800' },
    { id: 4, name: 'Herman Miller Aeron', price: '650.00€', badge: 'Mejor Valoración', img: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&q=80&w=800' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-50 text-orange-600 rounded-full text-sm font-bold uppercase tracking-wider mb-2">
          <Flame size={16} fill="currentColor" />
          Hot right now
        </div>
        <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight">Lo más <span className="text-orange-500 underline decoration-4 underline-offset-8">Popular</span> de hoy</h1>
        <p className="text-brand-secondary text-lg">Descubre los artículos que están arrasando en toda la plataforma. Stock limitado y alta demanda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {trends.map((p) => (
          <ProductCard key={p.id} {...p} category="Tendencias" />
        ))}
      </div>

      <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white overflow-hidden relative">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
              <TrendingUp className="text-orange-400" />
            </div>
            <h3 className="font-display text-2xl font-bold">Crecimiento de Búsquedas</h3>
            <p className="text-gray-400 text-sm">La moda vintage ha subido un 45% este mes en la zona norte.</p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
              <Star className="text-yellow-400" />
            </div>
            <h3 className="font-display text-2xl font-bold">Reseñas del Día</h3>
            <p className="text-gray-400 text-sm">Más de 1.200 valoraciones de 5 estrellas recibidas hoy.</p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
              <Zap className="text-blue-400" />
            </div>
            <h3 className="font-display text-2xl font-bold">Ventas Flash</h3>
            <p className="text-gray-400 text-sm">Próximo evento de ofertas relámpago en 12 horas.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
