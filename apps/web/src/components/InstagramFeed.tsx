import { useQuery } from '@tanstack/react-query';
import { AlertCircle, Instagram, Loader2 } from 'lucide-react';
import { InstagramService } from '@/services/instagramService';
import { Carousel } from './Carousel';
import { Tooltip } from './Tooltip';

export default function InstagramFeed() {
  /*
  const { data: posts, isLoading, isError } = useQuery({
    queryKey: ['instagram-feed'],
    queryFn: () => InstagramService.getFeed(9), // Get more posts for carousel
    staleTime: 1000 * 60 * 60, // Cache for 1 hour
  });
  */

  return (
    <div className="w-full max-w-6xl mx-auto py-12 px-4 font-inter">
      <Tooltip content="¡Más de 5K seguidores! Únete a nuestra comunidad" placement="top">
        <a 
          href="https://instagram.com/rifaslafavorita" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 mb-8 text-rose-500 hover:text-rose-400 transition-colors group cursor-pointer"
        >
          <Instagram size={24} className="group-hover:scale-110 transition-transform" />
          <span className="text-xl font-bold uppercase tracking-widest text-white group-hover:underline decoration-rose-500 underline-offset-4">Síguenos en Instagram</span>
        </a>
      </Tooltip>
      
      {/* 
        Temporarily disabled by user request
        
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
        <>
          <div className="hidden md:grid grid-cols-3 gap-4 md:gap-6">
            {posts?.slice(0, 6).map((post) => (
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
                  decoding="async"
                  width={400}
                  height={400}
                />
                
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Instagram className="text-white w-12 h-12 drop-shadow-lg scale-90 group-hover:scale-100 transition-transform" />
                </div>
                
                <div className="absolute inset-0 bg-linear-to-tr from-white/10 to-transparent pointer-events-none" />
              </a>
            ))}
          </div>

          <div className="md:hidden">
            <Carousel
              slidesPerView={1.2}
              spaceBetween={16}
              centeredSlides
              pagination
              autoplay={{ delay: 4000, disableOnInteraction: true }}
              loop
              breakpoints={{
                480: { slidesPerView: 2.2 },
              }}
            >
              {(posts || []).map((post) => (
                <a 
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={post.id}
                  className="w-full aspect-square relative overflow-hidden rounded-xl cursor-pointer block bg-gray-900"
                >
                  <img 
                    src={post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url} 
                    alt={post.caption || 'Instagram Post'}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                    width={400}
                    height={400}
                  />
                  
                  <div className="absolute inset-0 bg-linear-to-t from-rose-500/20 to-transparent pointer-events-none" />
                  
                  <div className="absolute bottom-3 right-3">
                    <Instagram className="text-white w-6 h-6 drop-shadow-lg" />
                  </div>
                </a>
              ))}
            </Carousel>
          </div>
        </>
      )} 
      */}
    </div>
  );
}
