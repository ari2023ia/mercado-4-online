import { Search, MapPin, Home, Maximize2, BedDouble, Bath } from 'lucide-react';
import { motion } from 'motion/react';

export default function CategoryRealEstate() {
  const listings = [
    { id: 1, title: 'Loft Moderno en el Centro', price: '350.000€', type: 'Venta', area: '85m²', beds: 1, baths: 1, img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800' },
    { id: 2, title: 'Chalet con Piscina Privada', price: '1.200€/mes', type: 'Alquiler', area: '210m²', beds: 4, baths: 3, img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800' },
    { id: 3, title: 'Apartamento Playa Vistas Mar', price: '215.000€', type: 'Venta', area: '65m²', beds: 2, baths: 1, img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div className="bg-brand-primary rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
        <div className="relative z-10 space-y-8 max-w-2xl">
          <h1 className="font-display text-5xl md:text-6xl font-bold leading-tight">Encuentra tu próximo <span className="text-blue-400">hogar</span> ideal.</h1>
          <p className="text-gray-400 text-lg">Explora miles de opciones de venta y alquiler con filtros por zona, metros cuadrados y características.</p>
          
          <div className="bg-white rounded-3xl p-2 flex flex-col md:flex-row gap-2 shadow-2xl">
            <div className="flex-grow flex items-center px-4 gap-3 text-brand-primary">
              <MapPin size={20} className="text-gray-400" />
              <input type="text" placeholder="Ciudad, barrio o CP" className="w-full py-4 text-sm outline-none" />
            </div>
            <div className="h-8 w-px bg-gray-100 self-center hidden md:block" />
            <div className="flex-grow flex items-center px-4 gap-3 text-brand-primary">
              <Home size={20} className="text-gray-400" />
              <select className="w-full py-4 text-sm outline-none bg-transparent">
                <option>Tipo de inmueble</option>
                <option>Pisos</option>
                <option>Casas</option>
                <option>Oficinas</option>
              </select>
            </div>
            <button className="bg-brand-accent text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2">
              <Search size={20} />
              Buscar
            </button>
          </div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-brand-accent/20 to-transparent pointer-events-none" />
      </div>

      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold font-display tracking-tight">Propiedades Destacadas</h2>
          <button className="text-sm font-bold text-brand-accent hover:underline">Ver todas</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listings.map((l) => (
            <motion.div 
              key={l.id}
              whileHover={{ y: -10 }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-50 group"
            >
              <div className="relative h-72">
                <img src={l.img} alt={l.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-brand-accent text-white px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider">{l.type}</span>
                </div>
              </div>
              <div className="p-8 space-y-6">
                <h3 className="font-display font-bold text-xl">{l.title}</h3>
                <div className="flex items-center gap-6 text-brand-secondary">
                  <div className="flex items-center gap-1.5">
                    <Maximize2 size={16} className="text-gray-300" />
                    <span className="text-sm font-semibold">{l.area}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BedDouble size={16} className="text-gray-300" />
                    <span className="text-sm font-semibold">{l.beds} Dorm.</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Bath size={16} className="text-gray-300" />
                    <span className="text-sm font-semibold">{l.baths} Baño</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <span className="text-2xl font-black text-brand-primary">{l.price}</span>
                  <button className="text-brand-accent font-bold text-sm tracking-wide">Más Detalles</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
