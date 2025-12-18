
import { createFileRoute, Link, useLoaderData } from '@tanstack/react-router'
import { Ticket, Calendar, ArrowRight } from 'lucide-react'
import { RaffleService, Raffle } from '@/services/raffleService'

export const Route = createFileRoute('/sorteos/')({
  component: RafflesPage,
  loader: async () => {
    try {
        const raffles = await RaffleService.getAll()
        return { raffles }
    } catch (e) {
        console.error("Failed to load raffles", e)
        return { raffles: [] }
    }
  },
   head: () => ({
    meta: [
      {
        title: 'Sorteos Disponibles | Rifas La Favorita',
      },
      {
        name: 'description',
        content: 'Compra tus tickets para los mejores sorteos de Barinas. Vehículos, motos y premios en efectivo. Juega y gana con La Favorita.',
      },
      {
        property: 'og:title',
        content: 'Sorteos Activos - Rifas La Favorita',
      },
    ],
  }),
})

function RafflesPage() {
  const { raffles } = useLoaderData({ from: '/sorteos/' })

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-20 font-inter">
       <section className="py-16 px-6 text-center bg-[#0a0a0c] border-b border-white/5">
            <h1 className="text-4xl md:text-6xl font-black uppercase italic text-white mb-6">
                Sorteos <span className="text-amber-500">Activos</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">
                Elige tu ticket de la suerte y prepárate para ganar. Nuestros sorteos juegan con las loterías oficiales de Venezuela.
            </p>
       </section>
        
       <section className="py-16 px-6 max-w-7xl mx-auto">
            {raffles.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {raffles.map((raffle) => (
                        <RaffleCard key={raffle.id} raffle={raffle} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 border border-white/5 rounded-2xl bg-white/2">
                    <Ticket className="mx-auto text-gray-600 mb-4" size={48} />
                    <h3 className="text-2xl font-bold text-gray-400">No hay sorteos activos por el momento</h3>
                    <p className="text-gray-500 mt-2">Vuelve pronto para nuevas oportunidades de ganar.</p>
                </div>
            )}
       </section>
    </div>
  )
}

function RaffleCard({ raffle }: { raffle: Raffle }) {
    return (
        <Link 
            to="/sorteos"
            className="group block bg-[#141416] border border-white/5 hover:border-amber-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_-10px_rgba(245,158,11,0.2)]"
        >
            <div className="aspect-video relative overflow-hidden">
                <img 
                    src={raffle.image} 
                    alt={raffle.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute top-4 right-4">
                    <span className={`
                        px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full
                        ${raffle.status === 'ACTIVE' ? 'bg-amber-500 text-black' : 'bg-gray-700 text-white'}
                    `}>
                        {raffle.status === 'ACTIVE' ? 'Disponible' : 'Próximamente'}
                    </span>
                </div>
                
                {/* Price Tag */}
                <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-lg">
                    <span className="text-xs text-gray-400 uppercase tracking-wide block">Ticket</span>
                    <span className="text-xl font-black text-white">{raffle.ticketPrice}</span>
                </div>
            </div>
            
            <div className="p-6 space-y-4">
                <div>
                     <h3 className="text-xl font-bold uppercase italic text-white mb-2 group-hover:text-amber-500 transition-colors line-clamp-2 white-space-nowrap text-ellipsis overflow-hidden">
                        {raffle.title}
                     </h3>
                     <p className="text-sm text-gray-400 font-medium">{raffle.prize}</p>
                </div>
                
                <div className="flex items-center gap-4 text-xs text-gray-500 font-mono border-t border-white/5 pt-4">
                    <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-amber-500" />
                        <span>{raffle.date}</span>
                    </div>
                </div>

                <div className="w-full py-3 bg-white/5 group-hover:bg-amber-500 text-gray-300 group-hover:text-black font-bold uppercase text-xs tracking-widest rounded transition-colors flex items-center justify-center gap-2">
                    <span>Comprar Ahora</span>
                    <ArrowRight size={16} />
                </div>
            </div>
        </Link>
    )
}
