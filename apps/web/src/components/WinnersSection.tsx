
import { Star, Trophy, Quote } from 'lucide-react'

export default function WinnersSection() {
  const winners = [
    {
      id: 1,
      name: 'Carlos Pérez',
      prize: 'Toyota Fortuner 2025',
      location: 'Socopó, Barinas',
      testimonial: '¡Nunca creí que fuera real hasta que tuve las llaves en mi mano! Son los mejores.',
      color: 'bg-emerald-500',
    },
    {
      id: 2,
      name: 'María Alejandra Gómez',
      prize: 'Moto Bera SBR',
      location: 'Barinas, Barinas',
      testimonial: 'Gracias a Rifas La Favorita por cambiar mi vida. ¡100% Responsables!',
      color: 'bg-blue-500',
    },
    {
      id: 3,
      name: 'José Gregorio Méndez',
      prize: '$5,000 USD Efectivo',
      location: 'Pedraza, Barinas',
      testimonial: 'El pago fue inmediato y transparente. ¡La Favorita sí cumple!',
      color: 'bg-purple-500',
    },
  ]

  return (
    <section className="py-24 px-6 bg-[#0c0c0e] relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-amber-500/20 to-transparent" />
        <div className="absolute top-20 right-20 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16 space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-500 text-xs font-bold tracking-widest uppercase">
                    <Trophy size={14} />
                    <span>Hall de la Fama</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black uppercase italic text-white">
                    Nuestros <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">Ganadores</span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Personas reales, premios reales. La felicidad de nuestros clientes es nuestra mejor garantía.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {winners.map((winner) => (
                    <div key={winner.id} className="group relative bg-[#141416] border border-white/5 rounded-2xl p-8 hover:border-amber-500/30 transition-all duration-300 hover:-translate-y-2">
                        <div className={`absolute top-0 right-0 w-24 h-24 ${winner.color}/10 rounded-bl-full -mr-px -mt-px pointer-events-none transition-colors group-hover:${winner.color}/20`} />
                        
                        <div className="mb-6 flex gap-1 text-amber-400">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={16} fill="currentColor" />
                            ))}
                        </div>

                        <div className="mb-6">
                            <Quote className="text-gray-700 mb-4 transform scale-x-[-1]" size={32} />
                            <p className="text-gray-300 italic leading-relaxed">
                                "{winner.testimonial}"
                            </p>
                        </div>

                        <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                            <div className={`w-12 h-12 rounded-full ${winner.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                                {winner.name.charAt(0)}
                            </div>
                            <div>
                                <h4 className="text-white font-bold">{winner.name}</h4>
                                <p className={`text-xs font-bold uppercase tracking-wider ${winner.color.replace('bg-', 'text-')}`}>
                                    {winner.prize}
                                </p>
                            </div>
                        </div>
                        
                        <div className="mt-4 flex items-center gap-2 text-xs text-gray-500 uppercase tracking-widest font-semibold">
                            <div className="w-1.5 h-1.5 rounded-full bg-gray-500" />
                            {winner.location}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12 text-center">
                <button className="px-8 py-3 bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-colors">
                    Ver Todos los Ganadores
                </button>
            </div>
        </div>
    </section>
  )
}
