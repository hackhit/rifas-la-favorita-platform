import { useQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { Ticket, Calendar, CheckCircle2, Clock, AlertCircle, ShoppingBag } from 'lucide-react'

import { requireAuth, useAuth, TicketsSkeleton } from '@/features/auth'
import { queryKeys } from '@/integrations/tanstack-query/root-provider'
import { api } from '@/lib/api'
import Footer from '@/components/Footer'

// Types
interface TicketData {
  id: string
  attributes: {
    code: string
    claimed: boolean
    purchasedAt?: string
    sorteo?: {
      data?: {
        id: string
        attributes: {
          title: string
          drawDate?: string
        }
      }
    }
  }
}

export const Route = createFileRoute('/mis-tickets')({
  // Require authentication
  beforeLoad: () => requireAuth(),
  
  // Show skeleton while loading
  pendingComponent: TicketsSkeleton,
  
  head: () => ({
    meta: [
      { title: 'Mis Tickets | Rifas La Favorita' },
      { name: 'description', content: 'Revisa todos tus tickets comprados y su estado en los sorteos de Rifas La Favorita.' },
    ],
    links: [
      { rel: 'canonical', href: 'https://www.lafavoritarifas.com/mis-tickets' },
    ],
  }),
  
  component: MyTicketsPage,
})

function MyTicketsPage() {
  const { user } = useAuth()

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: queryKeys.tickets.user(user?.id?.toString() || ''),
    queryFn: async () => {
      const res = await api.get<{ data: TicketData[] }>(`/tickets?user=${user?.id}`)
      return res
    },
    enabled: !!user?.id,
  })

  const tickets = data?.data ?? []

  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-white">
      <div className="flex-1 max-w-5xl mx-auto w-full p-6 pt-24 pb-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black uppercase italic text-white mb-2">
            Mis <span className="text-amber-500">Tickets</span>
          </h1>
          <p className="text-gray-400">
            Revisa el estado de todos tus tickets comprados
          </p>
        </div>

        {/* Content */}
        <section className="bg-[#0a0a0c] p-8 rounded-2xl shadow-xl border border-white/5">
          {/* Loading state */}
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
                <p className="text-gray-400">Cargando tickets...</p>
              </div>
            </div>
          )}

          {/* Error state */}
          {error && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mb-4">
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Error al cargar</h3>
              <p className="text-gray-400 mb-4">No pudimos cargar tus tickets</p>
              <button
                onClick={() => refetch()}
                className="px-6 py-2 bg-amber-500 text-black font-bold rounded-lg hover:bg-amber-400 transition-colors"
              >
                Reintentar
              </button>
            </div>
          )}

          {/* Empty state */}
          {!isLoading && !error && tickets.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-20 h-20 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-6">
                <ShoppingBag className="w-10 h-10 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Aún no tienes tickets
              </h3>
              <p className="text-gray-400 text-center mb-6 max-w-md">
                Explora nuestros sorteos activos y compra tu primer ticket para participar en increíbles premios.
              </p>
              <Link
                to="/sorteos"
                className="px-8 py-3 bg-amber-500 text-black font-bold uppercase tracking-widest rounded-lg hover:bg-amber-400 transition-colors"
              >
                Ver Sorteos
              </Link>
            </div>
          )}

          {/* Tickets list */}
          {!isLoading && !error && tickets.length > 0 && (
            <>
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-gray-400 text-sm">Total Tickets</p>
                  <p className="text-2xl font-bold text-white">{tickets.length}</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-gray-400 text-sm">Activos</p>
                  <p className="text-2xl font-bold text-amber-500">
                    {tickets.filter((t) => !t.attributes.claimed).length}
                  </p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 col-span-2 md:col-span-1">
                  <p className="text-gray-400 text-sm">Ganados</p>
                  <p className="text-2xl font-bold text-green-500">
                    {tickets.filter((t) => t.attributes.claimed).length}
                  </p>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full">
                  <thead className="bg-white/5 border-b border-white/10">
                    <tr>
                      <th className="p-4 text-left text-sm font-bold text-gray-300 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <Ticket className="w-4 h-4" />
                          Código
                        </div>
                      </th>
                      <th className="p-4 text-left text-sm font-bold text-gray-300 uppercase tracking-wider">
                        Sorteo
                      </th>
                      <th className="p-4 text-left text-sm font-bold text-gray-300 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          Fecha
                        </div>
                      </th>
                      <th className="p-4 text-left text-sm font-bold text-gray-300 uppercase tracking-wider">
                        Estado
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {tickets.map((ticket: TicketData) => (
                      <tr 
                        key={ticket.id} 
                        className="border-t border-white/5 hover:bg-white/5 transition-colors"
                      >
                        <td className="p-4">
                          <span className="font-mono font-bold text-white bg-amber-500/10 px-2 py-1 rounded">
                            {ticket.attributes.code}
                          </span>
                        </td>
                        <td className="p-4 text-gray-300">
                          {ticket.attributes.sorteo?.data?.attributes?.title ?? '—'}
                        </td>
                        <td className="p-4 text-gray-400 text-sm">
                          {ticket.attributes.purchasedAt 
                            ? new Date(ticket.attributes.purchasedAt).toLocaleDateString('es-VE')
                            : '—'
                          }
                        </td>
                        <td className="p-4">
                          {ticket.attributes.claimed ? (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-500/10 text-green-400 text-sm font-bold rounded-full">
                              <CheckCircle2 className="w-4 h-4" />
                              Ganador
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-500/10 text-amber-400 text-sm font-bold rounded-full">
                              <Clock className="w-4 h-4" />
                              Activo
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </div>
      <Footer />
    </div>
  )
}

