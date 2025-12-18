
import { Phone, Mail, MapPin, Send } from 'lucide-react'

export default function ContactSection() {
  return (
    <section className="relative py-24 px-6 bg-[#000000] border-t border-white/5 overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[32px_32px] mask-[radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />

        <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
                <div>
                    <h2 className="text-5xl font-black uppercase italic text-white mb-6">
                        Contáctanos
                    </h2>
                    <p className="text-xl text-gray-400 font-light">
                        ¿Tienes dudas? Estamos aquí para ayudarte. Escríbenos o visítanos en nuestra sede principal.
                    </p>
                </div>

                <div className="space-y-6">
                    <div className="flex items-start gap-4 p-6 bg-white/3 border border-white/5 rounded-xl">
                        <div className="p-3 bg-amber-500/10 rounded-lg text-amber-500">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <h4 className="text-white font-bold uppercase tracking-wider mb-1">Sede Principal</h4>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Calle Principal de Socopó, Estado Barinas.<br/>
                                Frente a la Plaza Bolívar.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 p-6 bg-white/3 border border-white/5 rounded-xl">
                        <div className="p-3 bg-amber-500/10 rounded-lg text-amber-500">
                            <Phone size={24} />
                        </div>
                        <div>
                            <h4 className="text-white font-bold uppercase tracking-wider mb-1">WhatsApp & Llamadas</h4>
                            <p className="text-gray-400 text-sm">
                                +58 000-000-0000
                            </p>
                            <p className="text-xs text-gray-500 mt-1">Atención 24/7</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 p-6 bg-white/3 border border-white/5 rounded-xl">
                        <div className="p-3 bg-amber-500/10 rounded-lg text-amber-500">
                            <Mail size={24} />
                        </div>
                        <div>
                            <h4 className="text-white font-bold uppercase tracking-wider mb-1">Correo Electrónico</h4>
                            <p className="text-gray-400 text-sm">
                                contacto@rifaslafavorita.com
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-[#0a0a0c] border border-white/10 rounded-2xl p-8 lg:p-12 shadow-2xl">
                <form className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Nombre</label>
                            <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors" placeholder="Tu Nombre" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Teléfono</label>
                            <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors" placeholder="0414 - 000 0000" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Correo (Opcional)</label>
                        <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors" placeholder="tucorreo@ejemplo.com" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Mensaje</label>
                        <textarea className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors h-32 resize-none" placeholder="¿En qué podemos ayudarte?"></textarea>
                    </div>

                    <button className="w-full py-4 bg-linear-to-r from-amber-500 to-amber-600 text-black font-black uppercase tracking-widest rounded-lg hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-all flex items-center justify-center gap-2 group">
                        <span>Enviar Mensaje</span>
                        <Send size={18} className="transform group-hover:translate-x-1 transition-transform" />
                    </button>
                    
                    <p className="text-xs text-gray-600 text-center uppercase tracking-wider">
                        Tus datos están protegidos. No compartimos información con terceros.
                    </p>
                </form>
            </div>
        </div>
    </section>
  )
}
