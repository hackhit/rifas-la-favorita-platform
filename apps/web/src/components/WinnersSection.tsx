'use client';

import { Quote, Star, Trophy, MapPin } from 'lucide-react';


interface Winner {
  id: number;
  name: string;
  prize: string;
  location: string;
  testimonial: string;
  color: string;
  photo?: string;
  winningNumber?: string;
}

export default function WinnersSection() {
  const winners: Winner[] = [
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
    {
      id: 4,
      name: 'Ana María Rodríguez',
      prize: 'iPhone 15 Pro Max',
      location: 'Barinitas, Barinas',
      testimonial: '¡Increíble experiencia! Participé por primera vez y gané.',
      color: 'bg-rose-500',
    },
    {
      id: 5,
      name: 'Pedro Luis Hernández',
      prize: '$2,500 USD Efectivo',
      location: 'Sabaneta, Barinas',
      testimonial: 'Todo fue transparente y el pago llegó el mismo día.',
      color: 'bg-cyan-500',
    },
    {
      id: 6,
      name: 'Luisa Fernanda Torres',
      prize: 'Moto Empire Keeway',
      location: 'Libertad, Barinas',
      testimonial: '¡Bendecida! La Favorita cumplió mi sueño de tener mi propia moto.',
      color: 'bg-orange-500',
    },
  ];

  const allWinners: Winner[] = [
    {
      id: 0,
      name: 'Gustavo Parra',
      prize: 'Toyota Hilux Kavak 2008',
      location: 'Portuguesa, Venezuela',
      testimonial: '¡Gracias a Rifas La Favorita por tan excelente premio! Con el número 0987 gané esta camioneta. Son una empresa muy seria y responsable.',
      color: 'bg-amber-500',
      photo: '/winners/winner-hilux-gustavo.png',
      winningNumber: '0987'
    },
    ...winners
  ];

  return (
    <section id="ganadores" className="py-24 px-6 bg-[#0c0c0e] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-amber-500/20 to-transparent" />
      <div className="absolute top-20 right-20 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-500 text-xs font-bold tracking-widest uppercase">
            <Trophy size={14} />
            <span>Nuestros Ganadores</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black uppercase italic text-white">
            Nuestros <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">Ganadores</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Personas reales, premios reales. La felicidad de nuestros clientes es nuestra mejor garantía.
          </p>
        </div>

        {/* Featured Winner */}
        <div className="flex justify-center">
            {allWinners.slice(0, 1).map((winner) => (
              <div 
                key={winner.id} 
                className={`
                  group relative bg-[#141416] border border-white/5 rounded-2xl 
                  hover:border-amber-500/30 transition-all duration-300 hover:-translate-y-2 
                  shrink-0 w-full max-w-[400px] overflow-hidden flex flex-col
                  ${winner.photo ? 'p-0' : 'p-8'}
                `}
              >
                {winner.photo ? (
                  <>
                    <div className="h-64 w-full relative shrink-0">
                      <img 
                        src={winner.photo} 
                        alt={winner.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-[#141416] via-transparent to-transparent opacity-90" />
                      {winner.winningNumber && (
                           <div className="absolute top-4 right-4 bg-amber-500 text-black font-black px-3 py-1 rounded-full text-xs shadow-lg z-10 transition-transform group-hover:scale-110">
                              Ticket #{winner.winningNumber}
                           </div>
                      )}
                    </div>
                    <div className="p-8 pt-2 flex flex-col flex-1 relative">
                      <div className="mb-4 flex gap-1 text-amber-400">
                          {[...Array(5)].map((_, i) => (
                          <Star key={i} size={16} fill="currentColor" />
                          ))}
                      </div>
                      <Quote className="text-gray-700 mb-2 transform scale-x-[-1]" size={24} />
                      <p className="text-white italic leading-relaxed mb-6 text-lg font-medium">
                          "{winner.testimonial}"
                      </p>
                      
                      <div className="mt-auto border-t border-white/10 pt-4">
                           <h4 className="text-amber-500 font-bold text-lg">{winner.name}</h4>
                           <p className="text-gray-400 text-sm font-bold uppercase">{winner.prize}</p>
                           <div className="flex items-center gap-2 mt-2 text-xs text-gray-400 uppercase tracking-widest font-semibold">
                              <MapPin size={12} /> {winner.location}
                           </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className={`absolute top-0 right-0 w-24 h-24 ${winner.color}/10 rounded-bl-full -mr-px -mt-px pointer-events-none transition-colors`} />
                    
                    <div className="mb-6 flex gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>

                    <div className="mb-6 flex-1">
                      <Quote className="text-gray-700 mb-4 transform scale-x-[-1]" size={32} />
                      <p className="text-gray-300 italic leading-relaxed">
                        "{winner.testimonial}"
                      </p>
                    </div>

                    <div className="flex items-center gap-4 pt-6 border-t border-white/5 mt-auto">
                      <div className={`w-12 h-12 rounded-full ${winner.color} flex items-center justify-center text-white font-bold text-lg shadow-lg shrink-0`}>
                        {winner.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-white font-bold">{winner.name}</h4>
                        <p className={`text-xs font-bold uppercase tracking-wider ${winner.color.replace('bg-', 'text-')}`}>
                          {winner.prize}
                        </p>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex items-center gap-2 text-xs text-gray-400 uppercase tracking-widest font-semibold">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                      {winner.location}
                    </div>
                  </>
                )}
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
  );
}
