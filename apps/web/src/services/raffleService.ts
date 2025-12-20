

export type RaffleStatus = 'ACTIVE' | 'CLOSED' | 'COMING_SOON'

export interface Raffle {
  id: string
  title: string
  date: string
  prize: string
  ticketPrice: string
  status: RaffleStatus
  image: string
}

// Mock data to replace Strapi
// TODO: Replace with real database call (e.g., Supabase) when ready
const MOCK_RAFFLES: Array<Raffle> = [
  {
    id: '1',
    title: 'Gran Sorteo de Fin de Año',
    date: '2025-12-31',
    prize: 'Toyota Hilux 2025 0km',
    ticketPrice: '$20.00',
    status: 'ACTIVE',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Sorteo Día de la Madre',
    date: '2026-05-15',
    prize: 'Viaje a Cancún para 2 personas',
    ticketPrice: '$10.00',
    status: 'COMING_SOON',
    image: 'https://images.unsplash.com/photo-1496417263034-38ec4f0d6b21?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Sorteo Relámpago',
    date: '2025-06-15',
    prize: 'iPhone 16 Pro Max',
    ticketPrice: '$5.00',
    status: 'CLOSED',
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=800'
  }
]

export const RaffleService = {
  getAll: async (): Promise<Array<Raffle>> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500))
    return MOCK_RAFFLES
  }
}
