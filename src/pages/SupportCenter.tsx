import { HelpCircle, Search, MessageSquare, Phone, Mail, ChevronRight, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { motion } from 'motion/react';

export default function SupportCenter() {
  const faqs = [
    { q: '¿Cómo funciona el pago seguro?', a: 'GlobalMark retiene el dinero hasta que confirmas que has recibido el producto correctamente.' },
    { q: '¿Tengo garantía en productos usados?', a: 'Depende del vendedor, pero ofrecemos una protección al comprador de 48h tras la recepción.' },
    { q: '¿Cómo puedo hacer una devolución?', a: 'Debes iniciar el proceso desde "Mis Pedidos" en un plazo máximo de 14 días.' },
    { q: '¿Qué hacer si no llega mi paquete?', a: 'Contacta con soporte de inmediato para abrir una incidencia con el transportista.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[3rem] p-12 md:p-20 text-white text-center relative overflow-hidden">
        <div className="relative z-10 space-y-8 max-w-2xl mx-auto">
          <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight">¿En qué podemos <br /> ayudarte hoy?</h1>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Buscar por palabra clave (ej. devoluciones, envíos)" 
              className="w-full bg-white text-brand-primary placeholder:text-gray-400 py-6 px-14 rounded-3xl outline-none shadow-2xl"
            />
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-accent focus:text-blue-600" size={24} />
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-sm font-bold opacity-80 uppercase tracking-widest">
            <span>Envíos</span> • <span>Pagos</span> • <span>Ventas</span> • <span>Seguridad</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all space-y-4">
          <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-brand-accent">
            <MessageSquare size={28} />
          </div>
          <h3 className="font-bold text-xl font-display uppercase tracking-tight">Chat en Vivo</h3>
          <p className="text-brand-secondary text-sm">Habla con un agente especializado ahora mismo. Tiempo medio de respuesta: 2 min.</p>
          <button className="text-brand-accent font-bold text-sm flex items-center gap-1 group">
            Iniciar chat <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all space-y-4">
          <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600">
            <Phone size={28} />
          </div>
          <h3 className="font-bold text-xl font-display uppercase tracking-tight">Llámanos</h3>
          <p className="text-brand-secondary text-sm">Soporte telefónico disponible de Lunes a Viernes de 9:00 a 18:00 (CET).</p>
          <button className="text-green-600 font-bold text-sm flex items-center gap-1 group">
            Ver número <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all space-y-4">
          <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600">
            <Mail size={28} />
          </div>
          <h3 className="font-bold text-xl font-display uppercase tracking-tight">Email</h3>
          <p className="text-brand-secondary text-sm">Envíanos un mensaje y te responderemos en menos de 24 horas laborables.</p>
          <button className="text-orange-600 font-bold text-sm flex items-center gap-1 group">
            Enviar correo <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8">
          <h2 className="font-display text-4xl font-bold tracking-tight">Preguntas <span className="text-brand-accent underline decoration-brand-accent/20">Frecuentes</span></h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl border border-gray-100 p-6 open:shadow-md transition-all">
                <summary className="list-none flex justify-between items-center cursor-pointer font-bold text-brand-primary">
                  {faq.q}
                  <ChevronRight size={20} className="group-open:rotate-90 transition-transform text-gray-300" />
                </summary>
                <p className="mt-4 text-brand-secondary text-sm leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
        
        <div className="bg-gray-50 rounded-[3rem] p-12 space-y-8">
          <h3 className="font-display text-3xl font-bold flex items-center gap-3">
            <ShieldCheck className="text-blue-500" />
            Nuestras Garantías
          </h3>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="shrink-0 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Truck size={18} className="text-blue-500" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">Envíos Certificados</h4>
                <p className="text-xs text-gray-500">Todos los envíos se realizan a través de agencias con seguimiento completo en tiempo real.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="shrink-0 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                <RefreshCcw size={18} className="text-blue-500" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">Devolución Sencilla</h4>
                <p className="text-xs text-gray-500">¿No es lo que esperabas? Tienes un sistema de disputas protegido por nuestro equipo legal.</p>
              </div>
            </div>
            <div className="pt-4">
              <button className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold hover:shadow-lg transition-all">
                Ver Guía de Seguridad
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
