import { Link } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, ShieldCheck, Github, Chrome } from 'lucide-react';
import { motion } from 'motion/react';

export default function Register() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[3rem] shadow-2xl p-10 md:p-12 space-y-10 border border-gray-50"
      >
        <div className="text-center space-y-2">
          <h1 className="font-display text-4xl font-bold tracking-tight">Únete a nosotros</h1>
          <p className="text-brand-secondary font-medium">Empieza a comprar y vender de forma segura</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2 mb-2 block">Nombre completo</label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Juan Pérez"
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-accent transition-all font-medium"
                />
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              </div>
            </div>
            <div className="relative">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2 mb-2 block">Email</label>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="ejemplo@correo.com"
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-accent transition-all font-medium"
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              </div>
            </div>
            <div className="relative">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2 mb-2 block">Contraseña</label>
              <div className="relative">
                <input 
                  type="password" 
                  placeholder="Crea una contraseña segura"
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-accent transition-all font-medium"
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-2xl text-blue-800 text-xs font-medium border border-blue-100">
            <ShieldCheck size={20} className="shrink-0 text-brand-accent" />
            <p>Al registrarte, aceptas nuestros términos de servicio y la política de privacidad de datos.</p>
          </div>

          <button className="w-full bg-brand-primary text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:shadow-xl hover:-translate-y-1 transition-all">
            Crear cuenta gratuita
            <ArrowRight size={20} />
          </button>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-xs font-bold uppercase tracking-widest">
              <span className="bg-white px-4 text-gray-400">O regístrate con</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 py-4 rounded-2xl border border-gray-100 hover:bg-gray-50 transition-all font-bold text-sm">
              <Chrome size={20} />
              Google
            </button>
            <button className="flex items-center justify-center gap-3 py-4 rounded-2xl border border-gray-100 hover:bg-gray-50 transition-all font-bold text-sm">
              <Github size={20} />
              Github
            </button>
          </div>
        </div>

        <p className="text-center text-sm font-medium">
          ¿Ya tienes una cuenta? <Link to="/login" className="text-brand-accent font-bold hover:underline">Inicia sesión</Link>
        </p>
      </motion.div>
    </div>
  );
}
