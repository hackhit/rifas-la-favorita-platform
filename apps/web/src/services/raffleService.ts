
import { raffles } from '../lib/strapiClient'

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

export const RaffleService = {
  getAll: async (): Promise<Raffle[]> => {
    try {
      const response = await raffles.find({
        populate: ['imagen'],
      })

      // @ts-ignore - Strapi client types might not be fully inferred without schema generation
      const data = response.data || []

      return data.map((item: any) => {
        // Handle Strapi v5 Image structure (which can be an array or object depending on single/multiple)
        const imageFormat = item.imagen
        let imageUrl = ''
        
        if (imageFormat) {
             // If it's an array (sometimes Strapi returns array for single media if not configured strictly)
             if (Array.isArray(imageFormat) && imageFormat.length > 0) {
                 imageUrl = imageFormat[0].url
             } else if (imageFormat.url) {
                 imageUrl = imageFormat.url
             }
        }
        
        // Ensure full URL if it's relative
        if (imageUrl && !imageUrl.startsWith('http')) {
             imageUrl = `${import.meta.env.VITE_STRAPI_URL}${imageUrl}`
        }

        // Fallback image
        if (!imageUrl) {
            imageUrl = 'https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?auto=format&fit=crop&q=80&w=800'
        }

        return {
          id: item.documentId || item.id,
          title: item.titulo || 'Sorteo Sin Título',
          date: item.fecha_sorteo || 'Fecha pendiente',
          prize: item.premio || 'Premio Sorpresa',
          ticketPrice: item.precio_ticket || 'Consultar',
          status: (item.estado as RaffleStatus) || 'COMING_SOON',
          image: imageUrl
        }
      })
    } catch (error) {
      console.error('Error fetching raffles from Strapi:', error)
      return []
    }
  }
}
