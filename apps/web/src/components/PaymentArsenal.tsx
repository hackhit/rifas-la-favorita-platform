import { useState, type ReactNode } from 'react'
import { Banknote, Wallet, Building2, Smartphone, Copy, Check, MessageCircle, Globe } from 'lucide-react'

// Datos extraídos de las imágenes
const CONTACT_NUMBERS = {
  main: '584165424374', // Principal
  secondary: '584161769367'
}

type Detail = {
  label: string
  value: string
  copyValue?: string
}

type PaymentMethod = {
  id: string
  name: string
  description: string
  img: string
  icon: ReactNode
  gradient: string
  isFlag?: boolean
  isCover?: boolean
  details: Detail[]
}

const PAYMENTS: PaymentMethod[] = [
  {
    id: 'banesco',
    name: 'Banesco',
    description: 'Transferencia',
    img: '/payment-icons/banesco.png',
    icon: <Building2 className="text-green-600" />,
    gradient: 'from-green-500/20 to-green-900/10 border-green-500/30',
    details: [
      { label: 'Cuenta', value: '0134-0476-31-4761028552', copyValue: '01340476314761028552' },
      { label: 'Titular', value: 'Argenis Torres' },
      { label: 'Cédula', value: 'V-13.831.960' }
    ]
  },
  {
    id: 'pago-movil',
    name: 'Pago Móvil',
    description: 'Banesco',
    img: '/payment-icons/ve-flag.png',
    icon: <Smartphone className="text-blue-500" />,
    gradient: 'from-blue-500/20 to-blue-900/10 border-blue-500/30',
    isFlag: true,
    details: [
      { label: 'Banco', value: 'Banesco (0134)' },
      { label: 'Teléfono', value: '0426-2750225' },
      { label: 'Cédula', value: 'V-13.831.960' }
    ]
  },
  {
    id: 'binance',
    name: 'Binance',
    description: 'Pay / Email',
    img: '/payment-icons/binance.png',
    icon: <Wallet className="text-yellow-500" />,
    gradient: 'from-yellow-500/20 to-yellow-900/10 border-yellow-500/30',
    details: [
      { label: 'Email / Pay', value: 'diegobinance11@gmail.com' }
    ]
  },
  {
    id: 'zelle',
    name: 'Zelle',
    description: 'Dólares',
    img: '/payment-icons/zelle-logo.png',
    icon: <Globe className="text-purple-500" />,
    gradient: 'from-purple-500/20 to-purple-900/10 border-purple-500/30',
    details: [
      { label: 'Correo', value: 'genesiscarillog9@gmail.com' },
      { label: 'Titular', value: 'Genesis Carrillo' }
    ]
  },
  {
    id: 'bancolombia',
    name: 'Bancolombia',
    description: 'Ahorros',
    img: '/payment-icons/bancolombia-logo.png',
    icon: <Banknote className="text-black dark:text-white" />, // Bancolombia logo is black/white
    gradient: 'from-gray-500/20 to-gray-900/10 border-gray-500/30', // Adjusted to neutral/corporate
    details: [
        { label: 'Cuenta Ahorros', value: '869-000004-018', copyValue: '869000004018' },
        { label: 'Titular', value: 'Jogrelys Torres' },
        { label: 'Cédula', value: '5001358654' }
    ]
  },
  {
    id: 'nequi',
    name: 'Nequi',
    description: 'Móvil',
    img: '/payment-icons/nequi-logo.png',
    icon: <Smartphone className="text-pink-500" />,
    gradient: 'from-pink-500/20 to-pink-900/10 border-pink-500/30',
    details: [
        { label: 'Cuenta', value: '3213958081' }
    ]
  }
]

export function PaymentArsenal() {
  const [copiedText, setCopiedText] = useState<string | null>(null)

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    setCopiedText(label) // Usamos el label como ID temporal del copiado
    setTimeout(() => setCopiedText(null), 2000)
  }

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hola Rifas La Favorita, quiero reportar un pago y participar en el sorteo de la Finca y la Hilux. Aquí está mi comprobante:")
    window.open(`https://wa.me/${CONTACT_NUMBERS.main}?text=${message}`, '_blank')
  }

  return (
    <section className="py-24 px-6 relative overflow-hidden bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 relative z-10">
            <h2 className="text-4xl md:text-6xl font-black uppercase italic text-white mb-6 leading-tight">
                Métodos de <span className="text-amber-500">Pago</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Pasa el cursor sobre tu método preferido para ver los datos. Haz clic en ellos para copiarlos y realiza tu pago al instante.
            </p>
        </div>

        {/* Grid Evolucionado */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {PAYMENTS.map((method) => (
                <div 
                    key={method.id}
                    className={`
                        group relative rounded-3xl border ${method.gradient} bg-[#0a0a0c]
                        transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl overflow-hidden
                        h-[280px] flex flex-col justify-between
                    `}
                >
                    {/* Background Glow */}
                    <div className={`absolute inset-0 bg-linear-to-br ${method.gradient} opacity-5 group-hover:opacity-20 transition-opacity duration-500`} />

                    {/* Default State (Logo & Name) */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 transition-all duration-500 group-hover:opacity-0 group-hover:scale-95 group-hover:-translate-y-4">
                        <div className="w-24 h-24 mb-6 rounded-2xl bg-white/5 flex items-center justify-center p-4 backdrop-blur-sm shadow-xl">
                            <img 
                                src={method.img} 
                                alt={method.name} 
                                className={`w-full h-full ${method.isCover ? 'object-cover rounded-lg opacity-80' : 'object-contain'} ${!method.isFlag && !method.isCover ? 'brightness-0 invert grayscale' : ''}`}
                            />
                        </div>
                        <h3 className="text-2xl font-black text-white uppercase italic">{method.name}</h3>
                        <p className="text-amber-500 font-bold tracking-widest text-xs uppercase mt-2">{method.description}</p>
                    </div>

                    {/* Hover State (Details) */}
                    <div className="absolute inset-x-0 bottom-0 h-full flex flex-col justify-center p-6 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-[#0a0a0c]/95 backdrop-blur-xl">
                        <h4 className="text-amber-500 font-bold uppercase text-xs tracking-widest mb-6 text-center border-b border-white/10 pb-4">
                            Datos para {method.name}
                        </h4>
                        <div className="space-y-4 w-full">
                            {method.details.map((detail, idx) => {
                                const copyId = `${method.id}-${idx}`
                                const isCopied = copiedText === copyId
                                
                                return (
                                    <div 
                                        key={idx} 
                                        onClick={() => handleCopy(detail.copyValue || detail.value, copyId)}
                                        className="cursor-pointer group/item"
                                    >
                                        <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">{detail.label}</p>
                                        <div className="flex items-center justify-between bg-white/5 p-2 rounded-lg border border-white/5 group-hover/item:border-amber-500/30 group-hover/item:bg-white/10 transition-colors">
                                            <span className="font-mono text-sm text-white truncate mr-2 select-all">
                                                {detail.value}
                                            </span>
                                            {isCopied ? (
                                                <Check size={14} className="text-green-500 shrink-0" />
                                            ) : (
                                                <Copy size={14} className="text-gray-400 group-hover/item:text-amber-500 shrink-0 transition-colors" />
                                            )}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                         <p className="text-[10px] text-gray-400 text-center mt-4">Clic para copiar</p>
                    </div>
                </div>
            ))}
        </div>

        {/* Action Bar (WhatsApp) */}
        <div className="relative rounded-3xl p-1 bg-linear-to-r from-amber-500 to-amber-700 max-w-4xl mx-auto shadow-[0_0_50px_-10px_rgba(245,158,11,0.3)]">
            <div className="bg-[#0a0a0c] rounded-[22px] px-6 py-10 md:px-12 md:py-12 flex flex-col md:flex-row items-center justify-between gap-8">
                
                <div className="text-center md:text-left space-y-2">
                    <h3 className="text-2xl md:text-3xl font-black uppercase italic text-white">
                        ¿Ya realizaste tu pago?
                    </h3>
                    <p className="text-gray-400">
                        Envía tu comprobante ahora mismo para validar tu ticket.
                    </p>
                </div>

                <div className="flex flex-col gap-3 w-full md:w-auto">
                    <button 
                        onClick={handleWhatsAppClick}
                        className="group relative px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-black uppercase tracking-widest rounded-xl transition-all shadow-lg hover:shadow-green-500/25 flex items-center justify-center gap-3 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        <MessageCircle size={24} className="fill-current" />
                        <span className="relative z-10">Enviar al WhatsApp</span>
                    </button>
                    <p className="text-[10px] text-gray-400 text-center uppercase font-bold tracking-wider">
                        Atención Inmediata
                    </p>
                </div>

            </div>
        </div>

      </div>
    </section>
  )
}
