import { Heart, ShoppingCart, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  id: number;
  name: string;
  price: string;
  img: string;
  rating?: number;
  badge?: string;
  category?: string;
  [key: string]: any;
}

export default function ProductCard({ name, price, img, rating = 4.5, badge, category }: ProductCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={img} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {badge && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-brand-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
            {badge}
          </div>
        )}
        <button className="absolute top-4 right-4 p-2 bg-white/40 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-red-500 transition-all">
          <Heart size={18} />
        </button>
      </div>
      <div className="p-6 space-y-3">
        {category && <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{category}</span>}
        <h3 className="font-bold text-lg leading-tight group-hover:text-brand-accent transition-colors">{name}</h3>
        <div className="flex items-center gap-1 text-yellow-400">
          <Star size={14} fill="currentColor" />
          <span className="text-xs font-bold text-gray-400">{rating}</span>
        </div>
        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-display font-bold text-brand-primary">{price}</span>
          <button className="bg-brand-primary text-white p-2.5 rounded-xl hover:bg-brand-accent transition-all">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
