
import { InstagramPost } from '../types/instagram'

const INSTAGRAM_API_URL = 'https://graph.instagram.com/me/media'

// Mock Data for fallback/dev
const MOCK_POSTS: InstagramPost[] = [
  {
    id: '1',
    media_type: 'IMAGE',
    media_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop', // Food/Lifestyle placeholder
    permalink: 'https://instagram.com',
    caption: '¡Gran sorteo este fin de semana! 🚗 #RifasLaFavorita #Barinas',
    timestamp: new Date().toISOString(),
  },
  {
    id: '2',
    media_type: 'IMAGE',
    media_url: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=800&auto=format&fit=crop', // Celebration
    permalink: 'https://instagram.com',
    caption: 'Felicitaciones a nuestra ganadora de Socopó. Entregas inmediatas. 🏆',
    timestamp: new Date().toISOString(),
  },
  {
    id: '3',
    media_type: 'IMAGE',
    media_url: 'https://images.unsplash.com/photo-1533227297464-942915aa447d?q=80&w=800&auto=format&fit=crop', // Party
    permalink: 'https://instagram.com',
    caption: 'La alegría se contagia. Compra tu ticket hoy.',
    timestamp: new Date().toISOString(),
  },
  {
    id: '4',
    media_type: 'IMAGE',
    media_url: 'https://images.unsplash.com/photo-1565514020176-db7936a71cb8?q=80&w=800&auto=format&fit=crop', // Gift
    permalink: 'https://instagram.com',
    caption: 'Premios sorpresa para nuestros seguidores más fieles.',
    timestamp: new Date().toISOString(),
  },
   {
    id: '5',
    media_type: 'IMAGE',
    media_url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop', // Event
    permalink: 'https://instagram.com',
    caption: 'Estamos ubicados en el corazón de Barinas.',
    timestamp: new Date().toISOString(),
  },
   {
    id: '6',
    media_type: 'IMAGE',
    media_url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop', // Fun
    permalink: 'https://instagram.com',
    caption: 'Diversión y premios garantizados.',
    timestamp: new Date().toISOString(),
  },
]

export const InstagramService = {
  /**
   * Fetches the latest media from the Instagram Basic Display API.
   * Leverages a long-lived access token usually stored in backend env.
   */
  getFeed: async (limit = 6): Promise<InstagramPost[]> => {
    // 1. Check if we are in Mock mode (Dev without tokens)
    const token = import.meta.env.VITE_INSTAGRAM_TOKEN
    const isMock = !token || import.meta.env.VITE_USE_MOCK_INSTAGRAM === 'true'

    if (isMock) {
      console.warn('⚠️ InstagramService: Using MOCK data (No token provided or Mock mode enabled)')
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

      return json.data as InstagramPost[]

    } catch (error) {
      console.error('🔥 InstagramService Error:', error)
      // Fallback to mocks on error to keep UI unbroken? Or re-throw? 
      // Decision: Fallback to empty array or specific error allowing UI to handle it.
      // For this robust implementation, let's return [] or handle in Component.
      throw error 
    }
  }
}
