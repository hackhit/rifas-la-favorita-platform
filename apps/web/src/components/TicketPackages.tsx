import { Ticket, Star, Zap, Crown, CheckCircle2, TrendingDown, Users, HelpCircle } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Tooltip } from './Tooltip'

interface PricingTier {
  quantity: number
  price: number
  name: string
  description: string
  icon: React.ReactNode
  features: string[]
  recommended?: boolean
  color: string
}

const SINGLE_TICKET_PRICE = 35

const PACKAGES: PricingTier[] = [
  {
    quantity: 1,
    price: 35,
    name: 'El Solitario',
    description: 'Perfecto para probar tu suerte por primera vez.',
    icon: <Ticket className="text-gray-400" />,
    features: ['1 Oportunidad de ganar', 'Participación garantizada', 'Soporte vía WhatsApp'],
    color: 'from-gray-700 to-gray-900',
  },
  {
    quantity: 3,
    price: 95,
    name: 'El Triplete',
    description: 'Triplica tus chances y ahorra dinero al instante.',
    icon: <Star className="text-blue-400" />,
    features: ['3 Oportunidades de ganar', 'Mejor valor por ticket', 'Ticket digital instantáneo'],
    color: 'from-blue-900/40 to-blue-900/10',
  },
  {
    quantity: 4,
    price: 115,
    name: 'El Combo',
    description: 'Un extra estratégico para asegurar tu suerte.',
    icon: <Users className="text-green-400" />,
    features: ['4 Oportunidades de ganar', 'Ahorro inteligente', 'Confirmación inmediata'],
    color: 'from-green-900/40 to-green-900/10',
  },
  {
    quantity: 5,
    price: 150,
    name: 'La Manito',
    description: 'Para los que van en serio a buscar ese premio.',
    icon: <Zap className="text-purple-400" />,
    features: ['5 Oportunidades de ganar', 'Alta probabilidad', 'Acceso a sorteos flash'],
    color: 'from-purple-900/40 to-purple-900/10',
  },
  {
    quantity: 10,
    price: 290,
    name: 'El Patrón',
    description: 'La estrategia definitiva para asegurar tu victoria.',
    icon: <Crown className="text-amber-400" />,
    features: ['10 Oportunidades de ganar', '¡Máxima Probabilidad!', 'Atención VIP Personalizada'],
    recommended: true,
    color: 'from-amber-500/20 to-amber-900/20',
  },
]

export function TicketPackages() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black uppercase italic text-white flex flex-col items-center gap-2">
                <span>Elige tu Pack de</span>
                <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600 drop-shadow-lg inline-flex items-center gap-2">
                    La Suerte
                    <Tooltip 
                      content={
                        <div className="space-y-2 text-left">
                          <p className="font-bold text-amber-400">💡 ¿Por qué comprar paquetes?</p>
                          <p>Mientras más tickets compres, mayor será tu ahorro y tus probabilidades de ganar.</p>
                          <p className="text-xs text-gray-400">Precio individual: $35 por ticket</p>
                        </div>
                      }
                      placement="right"
                      theme="dark"
                    >
                      <span className="cursor-help">
                        <HelpCircle className="w-6 h-6 text-gray-500 hover:text-amber-400 transition-colors" />
                      </span>
                    </Tooltip>
                </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
                Mientras más tickets tengas, más cerca estás de convertirte en el próximo gran ganador de La Favorita.
            </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
            {PACKAGES.map((pkg) => {
                const regularPrice = pkg.quantity * SINGLE_TICKET_PRICE
                const savings = regularPrice - pkg.price
                const hasSavings = savings > 0

                return (
                    <div 
                        key={pkg.quantity}
                        className={`
                            relative group rounded-3xl p-1 w-full md:w-[calc(50%-1.5rem)] lg:w-[calc(33.33%-1.5rem)] xl:w-[280px]
                            ${pkg.recommended ? 'bg-linear-to-b from-amber-300 via-amber-500 to-amber-700 shadow-[0_0_40px_-10px_rgba(245,158,11,0.3)] scale-105 z-10' : 'bg-[#1a1a1f] border border-white/5 hover:border-white/20'}
                            transition-all duration-300 hover:-translate-y-2 flex-grow-0 flex-shrink-0
                        `}
                    >
                        {pkg.recommended && (
                             <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-500 text-black px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest shadow-lg whitespace-nowrap z-20">
                                ⭐ Más Vendido
                             </div>
                        )}
                        
                        {hasSavings && !pkg.recommended && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500/10 border border-green-500/50 text-green-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap z-20 flex items-center gap-1">
                                <TrendingDown size={12} />
                                Ahorra ${savings}
                            </div>
                        )}
                        
                        <div className={`
                            h-full rounded-[20px] p-6 flex flex-col items-center text-center
                            bg-[#0a0a0c] relative overflow-hidden
                        `}>
                            {/* Inner Gradient */}
                            <div className={`absolute inset-0 bg-linear-to-b opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${pkg.color}`} />
                            
                            <div className="relative z-10 w-full flex flex-col h-full">
                                <div className="mb-6 p-4 rounded-2xl bg-white/5 w-16 h-16 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-500 text-3xl">
                                    {pkg.icon}
                                </div>
                                
                                <h3 className="text-2xl font-black uppercase italic text-white mb-2">{pkg.name}</h3>
                                <p className="text-sm text-gray-400 mb-6 min-h-[40px]">{pkg.description}</p>
                                
                                <div className="mb-8 relative">
                                    {hasSavings && (
                                        <div className="absolute -top-6 left-0 right-0 text-center">
                                            <span className="text-gray-400 line-through text-lg font-bold">
                                                ${regularPrice}
                                            </span>
                                            {pkg.recommended && (
                                                <span className="ml-2 text-green-400 text-xs font-bold uppercase bg-green-900/30 px-2 py-0.5 rounded">
                                                    Ahorra ${savings}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                    <div className="flex items-start justify-center gap-1">
                                        <span className="text-xl font-bold text-gray-400 mt-2">$</span>
                                        <span className="text-6xl font-black text-white tracking-tighter">{pkg.price}</span>
                                    </div>
                                    <span className="text-gray-400 text-sm font-medium block mt-2 uppercase tracking-widest">
                                        {pkg.quantity} {pkg.quantity === 1 ? 'Ticket' : 'Tickets'}
                                    </span>
                                </div>

                                <ul className="space-y-3 mb-8 text-left w-full pl-4 border-l border-white/10">
                                    {pkg.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                                            <CheckCircle2 size={16} className={pkg.recommended ? 'text-amber-500' : 'text-gray-400'} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-auto pt-6 border-t border-white/5 w-full">
                                    <Link 
                                        to="/sorteos" 
                                        className={`
                                            block w-full py-4 rounded-xl font-bold uppercase tracking-wider text-sm transition-all
                                            ${pkg.recommended 
                                                ? 'bg-amber-500 text-black hover:bg-amber-400 shadow-lg hover:shadow-amber-500/25' 
                                                : 'bg-white/5 text-white hover:bg-white/10 border border-white/5'}
                                        `}
                                    >
                                        Comprar Ahora
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
      </div>
    </section>
  )
}
