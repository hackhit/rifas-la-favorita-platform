
import type { InstagramPost } from '../types/instagram'

const INSTAGRAM_API_URL = 'https://graph.instagram.com/me/media'

// Mock Data for fallback/dev - optimized image URLs (WebP, 400px width)
const MOCK_POSTS: Array<InstagramPost> = [
  {
    id: '1',
    media_type: 'IMAGE',
    media_url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=400&fm=webp&auto=format&fit=crop',
    permalink: 'https://instagram.com/rifaslafavorita',
    caption: '¡Se va la Toyota Hilux! No te quedes sin tu ticket para este gran sorteo. #RifasLaFavorita #Barinas #Socopo',
    timestamp: '2025-01-01T00:00:00Z',
  },
  {
    id: '2',
    media_type: 'IMAGE',
    media_url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=400&fm=webp&auto=format&fit=crop',
    permalink: 'https://instagram.com/rifaslafavorita',
    caption: 'Gran Sorteo Finca El Paraíso 🌳🐄 20 hectáreas productivas pueden ser tuyas.',
    timestamp: '2025-01-01T00:00:00Z',
  },
  {
    id: '3',
    media_type: 'IMAGE',
    media_url: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?q=80&w=400&fm=webp&auto=format&fit=crop',
    permalink: 'https://instagram.com/rifaslafavorita',
    caption: '¡Premios en efectivo al instante! 💵 Felicidades a nuestros ganadores de esta semana.',
    timestamp: '2025-01-01T00:00:00Z',
  },
  {
    id: '4',
    media_type: 'IMAGE',
    media_url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=400&fm=webp&auto=format&fit=crop',
    permalink: 'https://instagram.com/rifaslafavorita',
    caption: 'Tecnología de punta también en nuestros premios. 💻📱 Compra tu número ganador.',
    timestamp: '2025-01-01T00:00:00Z',
  },
   {
    id: '5',
    media_type: 'IMAGE',
    media_url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=400&fm=webp&auto=format&fit=crop',
    permalink: 'https://instagram.com/rifaslafavorita',
    caption: 'Ganadería de primera para el ganador. 🐂 Inicia tu propio negocio agropecuario.',
    timestamp: '2025-01-01T00:00:00Z',
  },
   {
    id: '6',
    media_type: 'IMAGE',
    media_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400&fm=webp&auto=format&fit=crop',
    permalink: 'https://instagram.com/rifaslafavorita',
    caption: '¡Otro cliente satisfecho en Socopó! La suerte está de tu lado con La Favorita.',
    timestamp: '2025-01-01T00:00:00Z',
  },
]

export const InstagramService = {
  /**
   * Fetches the latest media from the Instagram Basic Display API.
   * Leverages a long-lived access token usually stored in backend env.
   */
  getFeed: async (limit = 6): Promise<Array<InstagramPost>> => {
    // 1. Check if we are in Mock mode (Dev without tokens)
    const token = import.meta.env.VITE_INSTAGRAM_TOKEN
    const isMock = !token || import.meta.env.VITE_USE_MOCK_INSTAGRAM === 'true'

    if (isMock) {
      console.warn('InstagramService: Using MOCK data (No token provided or Mock mode enabled)')
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 800))
      return MOCK_POSTS.slice(0, limit)
    }

    try {
      // 2. Fetch from Instagram Graph API
      // Fields we need: id, caption, media_type, media_url, permalink, thumbnail_url, timestamp
      const fields = 'id,caption,media_type,media_url,permalink,thumbnail_url,timestamp'
      const url = `${INSTAGRAM_API_URL}?fields=${fields}&access_token=${token}&limit=${limit}`

      const response = await fetch(url)
      
      if (!response.ok) {
        throw new Error(`Instagram API Error: ${response.statusText}`)
      }

      const json = await response.json()
      
      if (json.error) {
        throw new Error(json.error.message)
      }

      return json.data as Array<InstagramPost>

    } catch (error) {
      console.error('InstagramService Error:', error)
      // Fallback to mocks on error to keep UI unbroken? Or re-throw? 
      // Decision: Fallback to empty array or specific error allowing UI to handle it.
      // For this robust implementation, let's return [] or handle in Component.
      throw error 
    }
  }
}
