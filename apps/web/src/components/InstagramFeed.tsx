import { useQuery } from '@tanstack/react-query'
import { Instagram, Loader2, AlertCircle } from 'lucide-react'
import { InstagramService } from '@/services/instagramService'

export default function InstagramFeed() {
  const { data: posts, isLoading, isError } = useQuery({
    queryKey: ['instagram-feed'],
    queryFn: () => InstagramService.getFeed(6),
    staleTime: 1000 * 60 * 60, // Cache for 1 hour
  })

  return (
    <div className="w-full max-w-5xl mx-auto py-12 px-4 font-inter">
      <div className="flex items-center justify-center gap-2 mb-8 text-rose-500">
        <Instagram size={24} />
        <span className="text-xl font-bold uppercase tracking-widest text-white">Síguenos en Instagram</span>
      </div>
      
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
           <Loader2 className="animate-spin text-amber-500 w-10 h-10" />
        </div>
      ) : isError ? (
        <div className="text-center text-red-400 p-8 border border-red-900/50 bg-red-900/10 rounded-xl">
           <AlertCircle className="mx-auto mb-2" />
           <p>No se pudo cargar el feed de Instagram.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 justify-items-center">
            {posts?.map((post) => (
            <a 
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                key={post.id}
                className="w-full aspect-square relative group overflow-hidden rounded-xl cursor-pointer block bg-gray-900"
            >
                <img 
                    src={post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url} 
                    alt={post.caption || 'Instagram Post'}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Instagram className="text-white w-12 h-12 drop-shadow-lg scale-90 group-hover:scale-100 transition-transform" />
                </div>
                
                {/* Gradient shine effect */}
                <div className="absolute inset-0 bg-linear-to-tr from-white/10 to-transparent pointer-events-none" />
            </a>
            ))}
        </div>
      )}
    </div>
  )
}
