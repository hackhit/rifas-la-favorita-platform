
import { createFileRoute, Link } from '@tanstack/react-router'
import { Users, History, Target, Heart } from 'lucide-react'

import Footer from '@/components/Footer'

export const Route = createFileRoute('/nosotros')({
  component: AboutPage,
  head: () => ({
    meta: [
      {
        title: 'Nosotros | Rifas La Favorita - Tradición y Confianza en Barinas',
      },
      {
        name: 'description',
        content: 'Conoce la historia de Rifas La Favorita. Más de 10 años llevando alegría y transparencia a los hogares venezolanos. Empresa líder en sorteos en Socopó.',
      },
      {
        property: 'og:image',
        content: 'https://www.lafavoritarifas.com/og-nosotros.jpg',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: 'https://www.lafavoritarifas.com/nosotros',
      },
    ],
  }),
})

function AboutPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white pt-20 font-inter">
      {/* Hero Banner */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0c]">
           <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center space-y-6">
           <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-sm font-bold uppercase tracking-widest">
              <Users size={16} />
              <span>Nuestra Esencia</span>
           </div>
           
           <h1 className="text-5xl md:text-7xl font-black uppercase italic leading-none">
              Nuestra <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">Historia</span>
           </h1>
           
           <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">
              Más que una empresa de sorteos, somos una familia dedicada a cambiar vidas. Desde Socopó para toda Venezuela.
           </p>
        </div>
      </section>

      {/* Content Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
         <div className="space-y-8">
            <h2 className="text-3xl font-bold uppercase tracking-wide text-white border-l-4 border-amber-500 pl-6">
                El Comienzo de un Sueño
            </h2>
            <div className="text-gray-400 space-y-4 font-light leading-relaxed text-lg">
                <p>
                    Rifas La Favorita nació con una misión simple pero poderosa: brindar oportunidades reales y transparentes de ganar premios que transforman vidas. Lo que comenzó como un pequeño emprendimiento local en Socopó, hoy es un referente de seriedad en todo el estado Barinas.
                </p>
                <p>
                    A lo largo de los años, hemos entregado cientos de vehículos, motos y premios en efectivo, siempre con la garantía de pago inmediato que nos caracteriza.
                </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="p-6 bg-white/5 rounded-xl border border-white/10">
                    <History className="text-amber-500 mb-2" size={32} />
                    <h4 className="font-black text-2xl text-white">10+</h4>
                    <p className="text-xs uppercase tracking-widest text-gray-500">Años de Experiencia</p>
                </div>
                <div className="p-6 bg-white/5 rounded-xl border border-white/10">
                    <Target className="text-amber-500 mb-2" size={32} />
                    <h4 className="font-black text-2xl text-white">100+</h4>
                    <p className="text-xs uppercase tracking-widest text-gray-500">Ganadores Felices</p>
                </div>
            </div>
         </div>
         
         <div className="relative">
            <div className="aspect-4/5 bg-gray-900 rounded-2xl overflow-hidden relative shadow-2xl border border-white/10 group">
                <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent z-10" />
                {/* Placeholder for team/company image */}
                <img 
                    src="/about/trusted-team.png" 
                    alt="Comunidad y Equipo Rifas La Favorita" 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                <div className="absolute bottom-0 left-0 p-8 z-20">
                    <QuoteCard quote="La transparencia no es una opción, es nuestra única forma de trabajar." author="Gerencia General" />
                </div>
            </div>
             {/* Decorative Elements */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
         </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-20 px-6 bg-[#0a0a0c] border-y border-white/5">
         <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="grid md:grid-cols-2 gap-12">
                <div className="text-left space-y-4">
                    <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center text-black mb-4">
                        <Target size={24} />
                    </div>
                    <h3 className="text-2xl font-black uppercase text-white">Misión</h3>
                    <p className="text-gray-400 font-light">Ser la plataforma de sorteos más confiable de Venezuela, innovando constantemente para ofrecer las mejores probabilidades y premios del mercado.</p>
                </div>
                
                <div className="text-left space-y-4">
                    <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center text-black mb-4">
                        <Heart size={24} />
                    </div>
                    <h3 className="text-2xl font-black uppercase text-white">Valores</h3>
                    <p className="text-gray-400 font-light">Honestidad, Responsabilidad, Transparencia y Compromiso Social son los pilares inquebrantables de nuestra organización.</p>
                </div>
            </div>
         </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-3xl font-black uppercase italic text-white mb-8">
            ¿Listo para ser el próximo <span className="text-amber-500">Ganador</span>?
        </h2>
        <Link to="/sorteos" className="px-10 py-4 bg-amber-500 text-black font-black uppercase tracking-widest text-sm hover:bg-amber-400 transition-colors inline-block rounded">
            Ver Sorteos Disponibles
        </Link>
      </section>

      <Footer />
    </div>
  )
}

function QuoteCard({ quote, author }: { quote: string; author: string }) {
    return (
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
            <p className="text-white italic font-serif text-lg mb-4">"{quote}"</p>
            <p className="text-amber-500 font-bold text-xs uppercase tracking-widest">— {author}</p>
        </div>
    )
}
