
import { createFileRoute, Link } from '@tanstack/react-router'
import { Ticket, ArrowRight, Car, Trophy, Banknote, Sparkles, Gift, Clock, Users, Shield, CheckCircle } from 'lucide-react'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/sorteos/')({
  component: RafflesPage,
  head: () => ({
    meta: [
      {
        title: 'Gran Sorteo Navideño 2025 | Finca El Paraíso + Hilux Kavak',
      },
      {
        name: 'description',
        content: 'Gana una Finca de 20 hectáreas, una Toyota Hilux Kavak 2008, 5 Motos 0KM y $5,000 en efectivo. Tickets desde $35. Sorteo 20 de Diciembre.',
      },
    ],
  }),
})

function RafflesPage() {
  const PACKAGES = [
    { tickets: 1, price: 35, savings: null, popular: false },
    { tickets: 3, price: 95, savings: 10, popular: false },
    { tickets: 4, price: 115, savings: 25, popular: false },
    { tickets: 5, price: 150, savings: 25, popular: true },
    { tickets: 10, price: 290, savings: 60, special: true },
  ]

  return (
    <div className="min-h-screen bg-[#050505] text-white font-inter">
      
      {/* HERO SECTION - Full Screen Impact */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('/prizes/prize-1st-finca.jpg')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-linear-to-b from-[#050505] via-transparent to-[#050505]" />
          <div className="absolute inset-0 bg-linear-to-r from-[#050505] via-transparent to-[#050505]" />
        </div>
        
        {/* Floating Particles Effect */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-[150px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[200px]" />
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
          {/* Live Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-green-500/10 border border-green-500/30 mb-8 animate-bounce">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-green-400 font-bold uppercase tracking-widest text-sm">🎄 Sorteo Navideño Activo</span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase italic text-white leading-none mb-6">
            <span className="block text-transparent bg-clip-text bg-linear-to-r from-amber-300 via-amber-500 to-amber-600 animate-pulse">
              Gran Sorteo
            </span>
            <span className="block mt-2">
              Navideño<span className="text-amber-500">.</span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            Esta Navidad, cambia tu vida para siempre. 
            <span className="text-amber-500 font-bold"> Una finca, una camioneta y premios millonarios</span> te esperan.
          </p>

          {/* Countdown Timer Preview */}
          <div className="inline-flex items-center gap-4 bg-black/50 backdrop-blur-xl border border-amber-500/30 rounded-2xl px-8 py-4 mb-12">
            <Clock className="text-amber-500 w-6 h-6" />
            <div className="text-left">
              <span className="text-xs text-gray-400 uppercase tracking-widest block">Fecha del Sorteo</span>
              <span className="text-2xl font-black text-white">20 de Diciembre 2025</span>
            </div>
            <div className="h-12 w-px bg-white/10" />
            <div className="text-left">
              <span className="text-xs text-gray-400 uppercase tracking-widest block">Juega con</span>
              <span className="text-lg font-bold text-amber-500">Lotería del Táchira</span>
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a 
              href="#comprar"
              className="group relative inline-flex items-center gap-3 px-12 py-6 bg-linear-to-r from-amber-500 via-amber-400 to-amber-500 text-black font-black uppercase tracking-widest rounded-2xl text-lg hover:shadow-[0_0_60px_-10px_rgba(245,158,11,0.8)] transition-all transform hover:scale-105 active:scale-95 overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <Ticket className="w-7 h-7 relative z-10" />
              <span className="relative z-10">¡Comprar Mi Número!</span>
              <ArrowRight className="w-6 h-6 relative z-10 transform group-hover:translate-x-2 transition-transform" />
            </a>
            <Link 
              to="/"
              hash="ganadores"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest rounded-xl hover:bg-white/5 transition-all"
            >
              <Trophy className="w-5 h-5 text-amber-500" />
              <span>Ver Ganadores</span>
            </Link>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <span className="text-gray-500 text-sm uppercase tracking-widest">Descubre los premios</span>
            <div className="mt-4 w-6 h-10 border-2 border-gray-600 rounded-full mx-auto flex justify-center">
              <div className="w-1 h-3 bg-amber-500 rounded-full mt-2 animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* PRIZES SHOWCASE */}
      <section className="relative py-32 px-6 bg-[#0a0a0c]">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-amber-500/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-amber-500/50 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-amber-500 font-bold uppercase tracking-widest text-xs">Premios Monumentales</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black uppercase italic text-white mb-6">
              Lo Que Puedes <span className="text-amber-500">Ganar</span>
            </h2>
          </div>

          {/* Main Prize - Full Width */}
          <div className="relative mb-16 group">
            <div className="absolute -inset-2 bg-linear-to-r from-amber-500 via-yellow-400 to-amber-600 rounded-3xl opacity-30 blur-xl group-hover:opacity-50 transition-all duration-700 animate-pulse" />
            <div className="relative bg-[#141416] rounded-3xl overflow-hidden border-2 border-amber-500/50">
              <div className="grid lg:grid-cols-2">
                {/* Image */}
                <div className="relative h-[400px] lg:h-[600px] overflow-hidden">
                  <img 
                    src="/prizes/prize-1st-finca.jpg" 
                    alt="Finca El Paraíso - Primer Premio"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-linear-to-r from-transparent to-[#141416] lg:block hidden" />
                  <div className="absolute inset-0 bg-linear-to-t from-[#141416] to-transparent lg:hidden" />
                  
                  {/* Badge */}
                  <div className="absolute top-6 left-6 flex items-center gap-2">
                    <div className="px-5 py-3 bg-amber-500 text-black font-black uppercase tracking-widest rounded-full text-sm shadow-lg shadow-amber-500/50 animate-pulse">
                      🏆 1er Premio Mayor
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <h3 className="text-4xl lg:text-5xl font-black uppercase italic text-white mb-6">
                    Finca El <span className="text-amber-500">Paraíso</span>
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-black/50 rounded-xl p-5 border border-white/10">
                      <span className="text-amber-500 text-xs font-bold uppercase block mb-1">Terreno</span>
                      <span className="text-2xl font-black text-white">20 Hectáreas</span>
                    </div>
                    <div className="bg-black/50 rounded-xl p-5 border border-white/10">
                      <span className="text-amber-500 text-xs font-bold uppercase block mb-1">Animales</span>
                      <span className="text-2xl font-black text-white">+250</span>
                    </div>
                    <div className="bg-black/50 rounded-xl p-5 border border-white/10">
                      <span className="text-amber-500 text-xs font-bold uppercase block mb-1">Incluye</span>
                      <span className="text-2xl font-black text-white">Casa Equipada</span>
                    </div>
                    <div className="bg-black/50 rounded-xl p-5 border border-white/10">
                      <span className="text-amber-500 text-xs font-bold uppercase block mb-1">Extras</span>
                      <span className="text-2xl font-black text-white">50 🍺 Polar</span>
                    </div>
                  </div>

                  <p className="text-gray-400 leading-relaxed mb-8">
                    Incluye: 10 vacas, 200 gallinas, 15 lechones, 50 pollos, corral de hierro, vaquera y casa completamente equipada.
                    <span className="text-amber-500 font-bold"> ¡Lista para producir desde el día uno!</span>
                  </p>

                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-green-500" />
                      <span>Documentos en regla</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Entrega inmediata</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Prizes Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 2nd Prize */}
            <div className="group bg-[#141416] rounded-2xl border border-white/10 hover:border-blue-500/50 p-6 transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-blue-500/10 rounded-xl">
                  <Car className="w-8 h-8 text-blue-400" />
                </div>
                <div>
                  <span className="text-gray-400 text-xs font-bold uppercase">2do Premio</span>
                  <h4 className="text-xl font-black text-white">Hilux Kavak 2008</h4>
                </div>
              </div>
              <img 
                src="/prizes/prize-2nd-hilux.jpg" 
                alt="Toyota Hilux Kavak"
                className="w-full h-40 object-cover rounded-xl mb-4 group-hover:scale-[1.02] transition-transform"
              />
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full">NÍTIDA</span>
                <span className="text-gray-400 text-sm">+ 10 Cajas Polar</span>
              </div>
            </div>

            {/* 3rd-7th Prize */}
            <div className="group bg-[#141416] rounded-2xl border border-white/10 hover:border-purple-500/50 p-6 transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-500/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-purple-500/10 rounded-xl">
                  <Trophy className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                  <span className="text-gray-400 text-xs font-bold uppercase">3er - 7mo Premio</span>
                  <h4 className="text-xl font-black text-white">5 Motos 0KM</h4>
                </div>
              </div>
              <div className="h-40 bg-linear-to-br from-purple-500/20 to-black rounded-xl flex items-center justify-center mb-4">
                <span className="text-6xl">🏍️</span>
              </div>
              <p className="text-gray-400 text-sm">Empire / Bera - Totalmente nuevas</p>
            </div>

            {/* Cash Prize */}
            <div className="group bg-[#141416] rounded-2xl border border-white/10 hover:border-green-500/50 p-6 transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-green-500/10 md:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-green-500/10 rounded-xl">
                  <Banknote className="w-8 h-8 text-green-400" />
                </div>
                <div>
                  <span className="text-gray-400 text-xs font-bold uppercase">Premio Especial</span>
                  <h4 className="text-xl font-black text-white">$5,000 USD</h4>
                </div>
              </div>
              <div className="h-40 bg-linear-to-br from-green-500/20 to-black rounded-xl flex items-center justify-center mb-4">
                <span className="text-6xl">💵</span>
              </div>
              <p className="text-gray-400 text-sm">Efectivo a repartir entre ganadores</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="comprar" className="relative py-32 px-6 bg-[#050505]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
              <Ticket className="w-4 h-4 text-amber-500" />
              <span className="text-amber-500 font-bold uppercase tracking-widest text-xs">Asegura Tu Número</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black uppercase italic text-white mb-6">
              Elige Tu <span className="text-amber-500">Paquete</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              Mientras más tickets compres, más oportunidades tienes de ganar. 
              <span className="text-amber-500 font-bold"> ¡Y más ahorras!</span>
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 mb-12">
            {PACKAGES.map((pkg) => (
              <Link 
                key={pkg.tickets}
                to="/checkout/$sorteoId"
                params={{ sorteoId: '1' }}
                search={{ tickets: pkg.tickets }}
                className={`
                  relative flex flex-col items-center justify-center p-6 md:p-8 rounded-2xl border-2 transition-all transform hover:scale-105 active:scale-95 group
                  ${pkg.special 
                    ? 'bg-linear-to-br from-amber-500 via-amber-400 to-amber-600 text-black border-amber-400 shadow-2xl shadow-amber-500/30' 
                    : pkg.popular
                      ? 'bg-[#141416] text-white border-amber-500/50 hover:border-amber-500'
                      : 'bg-[#141416] text-white border-white/10 hover:border-amber-500/50'
                  }
                `}
              >
                {pkg.special && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-black text-amber-500 text-[10px] font-black uppercase tracking-widest rounded-full whitespace-nowrap">
                    🔥 Mejor Oferta
                  </div>
                )}
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-amber-500 text-black text-[10px] font-black uppercase tracking-widest rounded-full whitespace-nowrap">
                    ⭐ Popular
                  </div>
                )}
                
                <span className={`text-xs font-bold uppercase tracking-widest mb-2 ${pkg.special ? 'text-black/70' : 'text-gray-400'}`}>
                  {pkg.tickets} {pkg.tickets === 1 ? 'Ticket' : 'Tickets'}
                </span>
                <span className={`text-4xl md:text-5xl font-black ${pkg.special ? 'text-black' : 'text-white'}`}>
                  ${pkg.price}
                </span>
                {pkg.savings && (
                  <span className={`mt-2 text-xs font-bold ${pkg.special ? 'text-black/70' : 'text-green-400'}`}>
                    Ahorra ${pkg.savings}
                  </span>
                )}
                
                <ArrowRight className={`mt-4 w-5 h-5 transform group-hover:translate-x-2 transition-transform ${pkg.special ? 'text-black' : 'text-amber-500'}`} />
              </Link>
            ))}
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-500" />
              <span>Pago 100% Seguro</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" />
              <span>+500 Participantes</span>
            </div>
            <div className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-purple-500" />
              <span>Entrega Garantizada</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
