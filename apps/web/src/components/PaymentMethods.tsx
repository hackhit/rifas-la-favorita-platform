import { useState } from 'react'
import { CreditCard, Smartphone, Globe, Wallet } from 'lucide-react'

const METHODS = [
  {
    id: 'bs',
    name: 'Bolívares (Bs)',
    icon: <CreditCard size={20} />,
    image: '/payment-methods/payment-banesco.jpg',
    color: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
  },
  {
    id: 'col',
    name: 'Pesos / Bancolombia',
    icon: <Smartphone size={20} />,
    image: '/payment-methods/payment-bancolombia.jpg',
    color: 'bg-red-500/10 text-red-500 border-red-500/20'
  },
  {
    id: 'zelle',
    name: 'Zelle',
    icon: <Globe size={20} />,
    image: '/payment-methods/payment-zelle.jpg',
    color: 'bg-purple-500/10 text-purple-500 border-purple-500/20'
  },
  {
    id: 'crypto',
    name: 'Binance / USDT',
    icon: <Wallet size={20} />,
    image: '/payment-methods/payment-binance.jpg',
    color: 'bg-amber-500/10 text-amber-500 border-amber-500/20'
  }
]

export function PaymentMethods() {
  const [selected, setSelected] = useState(METHODS[0])

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-xl font-bold text-white">Métodos de Pago Manual</h3>
        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-500/20 text-green-400 border border-green-500/20 uppercase tracking-wide">
          Verificado
        </span>
      </div>

      {/* Tabs de Selección */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {METHODS.map((method) => (
          <button
            key={method.id}
            onClick={() => setSelected(method)}
            className={`
              flex items-center gap-2 px-4 py-3 rounded-xl border transition-all duration-300 min-w-max
              ${selected.id === method.id 
                ? `${method.color} border-current shadow-lg` 
                : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'}
            `}
          >
            {method.icon}
            <span className="font-bold text-sm tracking-wide">{method.name}</span>
          </button>
        ))}
      </div>

      {/* Preview de la Tarjeta */}
      <div className="relative group rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0c] aspect-4/5 md:aspect-video shadow-2xl transition-all duration-500">
        <div className="absolute inset-0 bg-white/5 animate-pulse pointer-events-none" />
        
        <img 
            src={selected.image} 
            alt={`Datos de pago para ${selected.name}`}
            className="w-full h-full object-contain relative z-10 transition-transform duration-700 group-hover:scale-105"
        />

        {/* Action Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/80 backdrop-blur-md border-t border-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
            <p className="text-xs text-center text-gray-300">
                Realiza el pago y envía el comprobante a nuestro WhatsApp para validar tu ticket.
            </p>
        </div>
      </div>
      
      <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10">
        <p className="text-sm text-gray-400 text-center">
            ⚠️ <span className="font-bold text-amber-500">Importante:</span> Reporta tu pago enviando una foto del comprobante al WhatsApp oficial.
        </p>
      </div>
    </div>
  )
}
