import { motion } from 'motion/react';
import { ShoppingCart, Heart, Star, ShieldCheck, Zap, ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const categories = [
    { name: 'Moda', path: '/categoria/ropa', img: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=800', desc: 'Tendencias actuales' },
    { name: 'Electrónica', path: '/categoria/electronica', img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=800', desc: 'Última tecnología' },
    { name: 'Inmuebles', path: '/categoria/inmuebles', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800', desc: 'Tu próximo hogar' },
  ];

  const advantages = [
    { icon: <ShieldCheck className="text-green-500" />, title: 'Compra Segura', desc: 'Tus pagos están protegidos al 100%' },
    { icon: <Zap className="text-yellow-500" />, title: 'Envío Rápido', desc: 'Recibe tus productos en 24/48h' },
    { icon: <TrendingUp className="text-blue-500" />, title: 'Mejor Precio', desc: 'Ofertas competitivas diarias' },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">
              <Zap size={14} />
              Ofertas de Primavera - Hasta 50%
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight tracking-tight">
              Compra y vende <br />
              <span className="text-brand-accent">sin moverte</span> de casa.
            </h1>
            <p className="text-lg text-brand-secondary max-w-lg leading-relaxed">
              GlobalMark es la plataforma más segura para encontrar lo que buscas o deshacerte de lo que ya no usas. Miles de productos a un clic.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/tendencias" 
                className="bg-brand-primary text-white px-8 py-4 rounded-2xl font-bold hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2"
              >
                Explorar Ofertas
                <ArrowRight size={20} />
              </Link>
              <button className="bg-white border border-gray-200 px-8 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all">
                Vende con nosotros
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-100 rounded-full blur-[100px] opacity-50" />
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1000" 
              alt="Marketplace Hero" 
              className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/3] relative z-10"
            />
            {/* Floating Tag */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-6 z-20 bg-white p-4 rounded-2xl shadow-xl space-y-2 border border-gray-100 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-lg text-green-600">
                  <Star fill="currentColor" size={20} />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-bold uppercase">Popular</div>
                  <div className="font-bold">4.9/5 Calificaciones</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Advantages */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {advantages.map((adv, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-gray-50 space-y-4 border border-transparent hover:border-gray-100 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-2xl">
                  {adv.icon}
                </div>
                <h3 className="font-display font-bold text-xl">{adv.title}</h3>
                <p className="text-brand-secondary">{adv.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex items-end justify-between">
            <div className="space-y-4">
              <h2 className="font-display text-4xl font-bold tracking-tight">Categorías <span className="text-brand-accent">Especializadas</span></h2>
              <p className="text-brand-secondary max-w-lg">Diseñamos cada sección con filtros optimizados para que encuentres exactamente lo que buscas.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat, idx) => (
              <Link 
                key={idx} 
                to={cat.path}
                className="group relative h-[500px] overflow-hidden rounded-3xl shadow-lg"
              >
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                  <span className="text-white/70 text-sm font-bold uppercase tracking-widest mb-2">{cat.desc}</span>
                  <h3 className="text-white font-display text-3xl font-bold mb-4">{cat.name}</h3>
                  <div className="flex items-center gap-2 text-white font-semibold">
                    Ver catálogo <ArrowRight size={18} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Offers */}
      <section className="px-4">
        <div className="max-w-7xl mx-auto bg-brand-accent rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-white">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">Vende con nosotros y llega a millones de compradores</h2>
              <p className="text-blue-100 text-lg">Publica tus anuncios gratis, gestiona tus ventas desde el móvil y recibe pagos seguros. </p>
              <button className="bg-white text-brand-accent px-10 py-4 rounded-2xl font-bold hover:shadow-2xl hover:-translate-y-1 transition-all">
                Empezar a Vender Ahora
              </button>
            </div>
            <div className="flex justify-center">
              <div className="relative w-72 h-[500px] bg-slate-900 rounded-[3rem] border-8 border-slate-800 shadow-2xl overflow-hidden hidden md:block">
                <div className="absolute top-0 w-full h-8 flex justify-center items-center">
                  <div className="w-20 h-4 bg-slate-800 rounded-full" />
                </div>
                <div className="p-4 mt-8 space-y-4">
                  <div className="w-full h-40 bg-gray-100 rounded-2xl animate-pulse" />
                  <div className="w-3/4 h-6 bg-gray-100 rounded-lg animate-pulse" />
                  <div className="w-full h-4 bg-gray-100 rounded-lg animate-pulse opacity-50" />
                  <div className="w-full h-32 bg-gray-100 rounded-2xl animate-pulse" />
                </div>
              </div>
            </div>
          </div>
          {/* Decorative Decals */}
          <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-white/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-blue-900/30 rounded-full blur-[100px]" />
        </div>
      </section>
    </div>
  );
}
