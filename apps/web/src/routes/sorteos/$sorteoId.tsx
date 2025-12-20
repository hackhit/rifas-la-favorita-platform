import { useQuery } from '@tanstack/react-query';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import Footer from '@/components/Footer';

export const Route = createFileRoute('/sorteos/$sorteoId')({
  loader: ({ params }) => {
    return { sorteoId: params.sorteoId };
  },
  component: () => {
    const { sorteoId } = Route.useParams();
    const { token } = useAuth();
    const navigate = useNavigate();

    // Nota: Lógica de auth mantenida segun requerimiento anterior
    useEffect(() => {
       if (!token) navigate({ to: '/login' });
    }, [token, navigate]);

    const { data, isLoading, error } = useQuery({
      queryKey: ['sorteo', sorteoId],
      queryFn: async () => {
        const res = await api.get(`/sorteos/${sorteoId}`) as Response;
        return res.json();
      },
      enabled: !!token,
    });

    if (isLoading) return <div className="text-center py-20 text-white min-h-screen bg-[#050505] pt-32">Cargando...</div>;
    if (error) return <div className="text-center py-20 text-red-400 min-h-screen bg-[#050505] pt-32">Error al cargar la rifa.</div>;

    const sorteo = data?.data?.attributes;

    return (
      <div className="flex flex-col min-h-screen bg-[#050505] text-white">
        <div className="flex-1 max-w-4xl mx-auto w-full p-6 pt-24 pb-12">
          <section className="bg-[#0a0a0c] p-6 rounded-2xl shadow-2xl relative overflow-hidden">
             {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>

            <h1 className="text-4xl font-bold mb-6 relative z-10">{sorteo?.title ?? 'Detalle del Sorteo'}</h1>
            {sorteo?.image?.data?.attributes?.url && (
              <img
                src={import.meta.env.VITE_STRAPI_URL + sorteo.image.data.attributes.url}
                alt={sorteo.title}
                className="w-full h-96 object-cover rounded-xl mb-8 shadow-lg"
              />
            )}
            <div className="space-y-6 relative z-10">
                <p className="text-xl text-gray-300 leading-relaxed">{sorteo?.description}</p>
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-6 bg-white/5 rounded-xl border border-white/10">
                    <div>
                        <p className="text-sm text-gray-500 uppercase tracking-widest mb-1">Precio por Ticket</p>
                        <p className="font-bold text-4xl text-amber-500">${sorteo?.price}</p>
                    </div>
                    <button
                        onClick={() => navigate({ to: `/checkout/${sorteoId}` })}
                        className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black font-black uppercase tracking-widest rounded-lg transition-all shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:scale-105"
                    >
                        Comprar Ticket
                    </button>
                </div>
            </div>
          </section>
        </div>
        <Footer />
      </div>
    );
  },
});
