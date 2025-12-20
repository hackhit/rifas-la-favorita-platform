import { Link } from '@tanstack/react-router'
import { Car, Home, Banknote, Trophy, Star, Sparkles, ArrowRight, Ticket } from 'lucide-react'

export function PrizesShowcase() {
  return (
    <section className="py-24 px-6 bg-[#0a0a0c] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-[200px] pointer-events-none animate-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30">
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
            <span className="text-amber-500 font-bold uppercase tracking-[0.2em] text-xs">¿Qué puedes ganar?</span>
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase italic text-white leading-tight">
            Premios <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 via-amber-500 to-amber-600 animate-pulse">Monumentales</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            No es solo una rifa, es la oportunidad de <span className="text-white font-bold">cambiar tu vida para siempre</span>. 
            Mira lo que tenemos preparado para ti.
          </p>
        </div>

        {/* Prize Cards - Hero Style */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          
          {/* 1st Prize - Finca El Paraíso */}
          <div className="group relative">
            {/* Glow Effect */}
            <div className="absolute -inset-2 bg-linear-to-r from-amber-500 via-yellow-500 to-amber-600 rounded-3xl opacity-30 group-hover:opacity-50 blur-xl transition-all duration-700 animate-pulse" />
            
            <div className="relative bg-[#141416] rounded-3xl border-2 border-amber-500/50 overflow-hidden shadow-2xl">
              {/* Badge */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                <div className="px-4 py-2 bg-amber-500 text-black text-xs font-black uppercase tracking-widest rounded-full shadow-lg shadow-amber-500/50 animate-bounce">
                  🏆 1er Premio
                </div>
                <div className="px-3 py-1 bg-green-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full">
                  Premio Mayor
                </div>
              </div>

              {/* Image */}
              <div className="relative h-[400px] md:h-[500px] overflow-hidden">
                <img 
                  src="/prizes/prize-1st-finca.jpg" 
                  alt="Finca El Paraíso - Primer Premio" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  width={600}
                  height={500}
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#141416] via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="relative p-8 -mt-24">
                <div className="flex items-center gap-2 mb-4">
                  <Home className="text-amber-500 w-8 h-8" />
                  <h3 className="text-3xl md:text-4xl font-black uppercase italic text-white">
                    Finca El Paraíso
                  </h3>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-black/50 rounded-xl p-4 border border-white/10">
                    <span className="text-amber-500 text-sm font-bold uppercase">Terreno</span>
                    <p className="text-white font-black text-xl">20 Hectáreas</p>
                  </div>
                  <div className="bg-black/50 rounded-xl p-4 border border-white/10">
                    <span className="text-amber-500 text-sm font-bold uppercase">Animales</span>
                    <p className="text-white font-black text-xl">+250 Animales</p>
                  </div>
                  <div className="bg-black/50 rounded-xl p-4 border border-white/10">
                    <span className="text-amber-500 text-sm font-bold uppercase">Incluye</span>
                    <p className="text-white font-black text-xl">Casa Equipada</p>
                  </div>
                  <div className="bg-black/50 rounded-xl p-4 border border-white/10">
                    <span className="text-amber-500 text-sm font-bold uppercase">Extras</span>
                    <p className="text-white font-black text-xl">50 🍺 Polar</p>
                  </div>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">
                  Incluye: 10 animales, 200 gallinas, 15 lechones, 50 pollos, corral de hierro, vaquera y casa equipada. 
                  <span className="text-amber-500 font-bold"> ¡Todo listo para producir!</span>
                </p>
              </div>
            </div>
          </div>

          {/* 2nd Prize - Hilux + Extras */}
          <div className="group relative">
            {/* Glow Effect */}
            <div className="absolute -inset-2 bg-linear-to-r from-blue-500 via-purple-500 to-blue-600 rounded-3xl opacity-20 group-hover:opacity-40 blur-xl transition-all duration-700" />
            
            <div className="relative bg-[#141416] rounded-3xl border border-white/10 group-hover:border-blue-500/50 overflow-hidden shadow-2xl transition-all duration-500">
              {/* Badge */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                <div className="px-4 py-2 bg-gray-700 text-white text-xs font-black uppercase tracking-widest rounded-full">
                  🥈 2do Premio
                </div>
              </div>

              {/* Image */}
              <div className="relative h-[400px] md:h-[500px] overflow-hidden">
                <img 
                  src="/prizes/prize-2nd-hilux.jpg" 
                  alt="Hilux Kavak 2008 - Segundo Premio" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
                  loading="lazy"
                  decoding="async"
                  width={600}
                  height={500}
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#141416] via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="relative p-8 -mt-24">
                <div className="flex items-center gap-2 mb-4">
                  <Car className="text-blue-400 w-8 h-8" />
                  <h3 className="text-3xl md:text-4xl font-black uppercase italic text-white">
                    Hilux Kavak 2008
                  </h3>
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full border border-green-500/30">
                    NÍTIDA
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-black/50 rounded-xl p-4 border border-white/10">
                    <span className="text-blue-400 text-sm font-bold uppercase">Vehículo</span>
                    <p className="text-white font-black text-xl">Toyota Hilux</p>
                  </div>
                  <div className="bg-black/50 rounded-xl p-4 border border-white/10">
                    <span className="text-blue-400 text-sm font-bold uppercase">Extras</span>
                    <p className="text-white font-black text-xl">10 🍺 Polar</p>
                  </div>
                </div>

                {/* Special Prizes Section */}
                <div className="bg-linear-to-r from-amber-500/10 to-purple-500/10 rounded-xl p-4 border border-amber-500/20 mb-4">
                  <h4 className="text-amber-500 font-black uppercase text-sm tracking-widest mb-3 flex items-center gap-2">
                    <Star className="w-4 h-4" />
                    Premios Especiales
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    <div className="flex items-center gap-2 bg-black/50 px-4 py-2 rounded-lg">
                      <Trophy className="text-amber-500 w-5 h-5" />
                      <span className="text-white font-bold">5 Motos 0KM</span>
                    </div>
                    <div className="flex items-center gap-2 bg-black/50 px-4 py-2 rounded-lg">
                      <Banknote className="text-green-500 w-5 h-5" />
                      <span className="text-white font-bold">$5,000 Dólares</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MEGA CTA Section */}
        <div className="relative">
          {/* Animated Border */}
          <div className="absolute -inset-1 bg-linear-to-r from-amber-500 via-yellow-400 to-amber-500 rounded-3xl opacity-75 blur-sm animate-pulse" />
          
          <div className="relative bg-[#0a0a0c] rounded-3xl p-8 md:p-12 text-center border border-amber-500/50">
            {/* Floating Elements */}
            <div className="absolute top-4 left-4 animate-bounce delay-100">
              <Sparkles className="text-amber-500 w-6 h-6" />
            </div>
            <div className="absolute top-4 right-4 animate-bounce delay-300">
              <Star className="text-amber-500 w-6 h-6" />
            </div>
            <div className="absolute bottom-4 left-4 animate-bounce delay-500">
              <Trophy className="text-amber-500 w-6 h-6" />
            </div>
            <div className="absolute bottom-4 right-4 animate-bounce delay-700">
              <Sparkles className="text-amber-500 w-6 h-6" />
            </div>

            <h3 className="text-3xl md:text-5xl font-black uppercase italic text-white mb-4">
              ¡No te quedes <span className="text-amber-500">sin tu número!</span>
            </h3>
            <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Cada ticket es una oportunidad real de cambiar tu vida. 
              <span className="text-white font-bold"> Los números se agotan rápido.</span>
            </p>

            {/* Price Display */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center min-w-[140px] hover:border-amber-500/50 transition-colors">
                <span className="text-gray-400 text-xs font-bold uppercase block mb-1">Desde</span>
                <span className="text-4xl font-black text-white">$35</span>
                <span className="text-gray-400 text-sm block">1 Ticket</span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center min-w-[140px] hover:border-amber-500/50 transition-colors">
                <span className="text-gray-400 text-xs font-bold uppercase block mb-1">Popular</span>
                <span className="text-4xl font-black text-white">$95</span>
                <span className="text-gray-400 text-sm block">3 Tickets</span>
              </div>
              <div className="bg-amber-500 rounded-2xl p-6 text-center min-w-[140px] transform hover:scale-105 transition-transform shadow-lg shadow-amber-500/30">
                <span className="text-black text-xs font-black uppercase block mb-1">🔥 Mejor Oferta</span>
                <span className="text-4xl font-black text-black">$290</span>
                <span className="text-black/70 text-sm block">10 Tickets</span>
              </div>
            </div>

            {/* CTA Button */}
            <Link 
              to="/sorteos"
              className="inline-flex items-center gap-3 px-10 py-5 bg-linear-to-r from-amber-500 to-amber-600 text-black font-black uppercase tracking-widest rounded-xl hover:shadow-[0_0_40px_-5px_rgba(245,158,11,0.7)] transition-all transform hover:scale-105 active:scale-95 group text-lg"
            >
              <Ticket className="w-6 h-6" />
              <span>¡Comprar Mi Número Ahora!</span>
              <ArrowRight className="w-6 h-6 transform group-hover:translate-x-2 transition-transform" />
            </Link>

            <p className="text-gray-400 text-sm mt-6">
              💳 Pago Móvil • Zelle • Binance • Transferencia • <span className="text-green-500">WhatsApp Inmediato</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
