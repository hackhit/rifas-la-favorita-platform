import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ShieldCheck, Lock, CreditCard, AlertCircle, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react'

import { requireAuth, CheckoutSkeleton } from '@/features/auth'
import { useRaffle, type RaffleViewModel } from '@/features/rifas'
import { useCreateCheckout, usePaymentStatus, getAvailablePackages, type TicketPackage } from '@/features/checkout'
import Footer from '@/components/Footer'
import { PaymentMethods } from '@/components/PaymentMethods'

// =============================================================================
// ROUTE DEFINITION
// =============================================================================

export const Route = createFileRoute('/checkout/$sorteoId')({
  // Require authentication for checkout
  beforeLoad: () => requireAuth(),
  
  pendingComponent: CheckoutSkeleton,
  
  head: () => ({
    meta: [
      { title: 'Finalizar Compra | Rifas La Favorita' },
      { name: 'robots', content: 'noindex' }, // Don't index checkout pages
    ],
  }),
  
  component: CheckoutPage,
})

// =============================================================================
// CHECKOUT PAGE COMPONENT
// =============================================================================

function CheckoutPage() {
  const { sorteoId } = Route.useParams()
  const [selectedPackage, setSelectedPackage] = useState<TicketPackage | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Fetch raffle details
  const { data: raffle, isLoading, isError } = useRaffle(sorteoId)

  // Checkout mutation with idempotency
  const checkout = useCreateCheckout({
    onError: (err) => {
      setError(err.message || 'Error al crear la sesión de pago. Intenta de nuevo.')
    },
    autoRedirect: true,
  })

  // Payment status polling (for manual payments)
  const { data: payment } = usePaymentStatus(
    checkout.data?.orderId ?? null,
    { enabled: !!checkout.data?.orderId }
  )

  // Get packages with raffle price
  const packages = getAvailablePackages(raffle?.price || 35)

  // Default to first package if none selected
  const currentPackage = selectedPackage || packages[0]

  // Handle checkout submission
  const handleCheckout = () => {
    if (!raffle || !currentPackage) return
    
    setError(null)
    checkout.mutate({
      raffleId: sorteoId,
      tickets: currentPackage.tickets,
    })
  }

  // Loading state
  if (isLoading) {
    return <CheckoutSkeleton />
  }

  // Error state
  if (isError || !raffle) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6">
        <div className="max-w-md text-center">
          <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Sorteo no encontrado</h1>
          <p className="text-gray-400 mb-6">El sorteo que buscas no existe o ya no está disponible.</p>
          <Link
            to="/sorteos"
            className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-black font-bold rounded-lg hover:bg-amber-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Ver Sorteos
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-white">
      <div className="flex-1 max-w-5xl mx-auto w-full p-6 pt-24 pb-12">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/sorteos" 
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a sorteos
          </Link>
          <h1 className="text-3xl font-black italic uppercase">
            Finalizar <span className="text-amber-500">Compra</span>
          </h1>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left Column - Package Selection */}
          <div className="lg:col-span-3 space-y-6">
            {/* Package Selection */}
            <div className="bg-[#0a0a0c] p-6 rounded-2xl shadow-xl border border-white/5">
              <h3 className="font-bold text-lg mb-4">Selecciona tu Paquete</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {packages.map((pkg) => (
                  <button
                    key={pkg.tickets}
                    onClick={() => setSelectedPackage(pkg)}
                    className={`p-4 rounded-xl border-2 transition-all text-left relative ${
                      currentPackage.tickets === pkg.tickets
                        ? 'border-amber-500 bg-amber-500/10'
                        : 'border-white/10 hover:border-white/30 bg-white/5'
                    }`}
                  >
                    {pkg.recommended && (
                      <span className="absolute -top-2 -right-2 px-2 py-0.5 bg-amber-500 text-black text-xs font-bold rounded-full">
                        ★ MEJOR
                      </span>
                    )}
                    {pkg.popular && !pkg.recommended && (
                      <span className="absolute -top-2 -right-2 px-2 py-0.5 bg-purple-500 text-white text-xs font-bold rounded-full">
                        POPULAR
                      </span>
                    )}
                    
                    <div className="text-2xl font-black text-white">{pkg.tickets}</div>
                    <div className="text-xs text-gray-400">{pkg.tickets === 1 ? 'ticket' : 'tickets'}</div>
                    <div className="text-amber-500 font-bold mt-2">${pkg.price}</div>
                    {pkg.savings > 0 && (
                      <div className="text-green-400 text-xs">Ahorras ${pkg.savings}</div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <OrderSummary raffle={raffle} pkg={currentPackage} />

            {/* Security Badge */}
            <div className="bg-green-900/10 border border-green-500/20 p-4 rounded-xl flex items-start gap-3">
              <ShieldCheck className="text-green-500 shrink-0" />
              <div>
                <h5 className="font-bold text-green-500 text-sm">Pago 100% Seguro</h5>
                <p className="text-xs text-green-400/80 mt-1">
                  Tus datos están protegidos con encriptación SSL de 256-bits. 
                  No almacenamos tu información financiera.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Payment */}
          <div className="lg:col-span-2">
            <div className="bg-[#0a0a0c] p-8 rounded-2xl shadow-xl border border-white/5 sticky top-28">
              <div className="text-center mb-6">
                <Lock className="w-12 h-12 text-amber-500 mx-auto mb-3" />
                <h3 className="text-2xl font-bold">Pago Seguro</h3>
                <p className="text-gray-400 text-sm mt-2">
                  Serás redirigido a Stripe para completar tu compra.
                </p>
              </div>

              {/* Total */}
              <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-xl mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Total a pagar</span>
                  <span className="text-3xl font-black text-amber-500">${currentPackage.price}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {currentPackage.tickets} {currentPackage.tickets === 1 ? 'ticket' : 'tickets'} • 
                  ${currentPackage.pricePerTicket.toFixed(2)}/ticket
                </p>
              </div>

              {/* Pay Button */}
              <button
                onClick={handleCheckout}
                disabled={checkout.isPending}
                className="w-full py-4 bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/50 text-black font-black uppercase tracking-widest rounded-xl transition-all shadow-lg hover:shadow-amber-500/20 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {checkout.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Procesando...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    Pagar con Tarjeta
                  </>
                )}
              </button>

              {/* Divider */}
              <div className="relative py-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-[#0a0a0c] px-2 text-gray-500 font-bold tracking-widest">
                    O método manual
                  </span>
                </div>
              </div>

              {/* Manual Payment Methods */}
              <PaymentMethods />

              {/* Terms */}
              <p className="text-center text-xs text-gray-500 mt-6">
                Al completar la compra, aceptas nuestros{' '}
                <Link to="/terminos" className="underline hover:text-amber-500">
                  Términos y Condiciones
                </Link>.
              </p>

              {/* Payment Status */}
              {payment && (
                <div className="mt-6 p-3 bg-white/5 rounded-lg flex items-center gap-2">
                  {payment.status === 'paid' || payment.status === 'confirmed' ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  ) : (
                    <Loader2 className="w-5 h-5 text-amber-500 animate-spin" />
                  )}
                  <div>
                    <p className="text-xs text-gray-400">Estado de pago:</p>
                    <span className="font-mono text-amber-500 text-sm">{payment.status}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

// =============================================================================
// ORDER SUMMARY COMPONENT
// =============================================================================

interface OrderSummaryProps {
  raffle: RaffleViewModel
  pkg: TicketPackage
}

function OrderSummary({ raffle, pkg }: OrderSummaryProps) {

  return (
    <div className="bg-[#0a0a0c] p-6 rounded-2xl shadow-xl border border-white/5">
      <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
        <CreditCard className="text-amber-500" size={20} />
        Resumen del Pedido
      </h3>

      <div className="flex gap-4 mb-6">
        {raffle.imageUrl ? (
          <img
            src={raffle.imageUrl}
            className="w-24 h-24 object-cover rounded-lg bg-gray-800"
            alt={raffle.title}
          />
        ) : (
          <div className="w-24 h-24 bg-gray-800 rounded-lg flex items-center justify-center text-xs text-gray-500">
            Sin Imagen
          </div>
        )}
        <div>
          <h4 className="font-bold text-white line-clamp-2">{raffle.title}</h4>
          <p className="text-sm text-gray-400 mt-1">{pkg.name}</p>
          <p className="text-amber-500 font-bold mt-2">{pkg.tickets} tickets</p>
        </div>
      </div>

      <div className="border-t border-white/10 pt-4 space-y-2">
        <div className="flex justify-between text-gray-400">
          <span>Precio unitario</span>
          <span>${raffle.price.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-400">
          <span>Cantidad</span>
          <span>{pkg.tickets} tickets</span>
        </div>
        {pkg.savings > 0 && (
          <div className="flex justify-between text-green-400">
            <span>Descuento</span>
            <span>-${pkg.savings.toFixed(2)} ({pkg.savingsPercentage}%)</span>
          </div>
        )}
        <div className="flex justify-between text-xl font-bold text-white pt-2 border-t border-white/10 mt-2">
          <span>Total</span>
          <span className="text-amber-500">${pkg.price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}

