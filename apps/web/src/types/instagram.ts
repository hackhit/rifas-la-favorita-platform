
export interface InstagramPost {
  id: string
  caption?: string
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
  media_url: string
  permalink: string
  thumbnail_url?: string // For videos
  timestamp: string
}

export interface InstagramFeedState {
  data: Array<InstagramPost>
  isLoading: boolean
  error: Error | null
}
