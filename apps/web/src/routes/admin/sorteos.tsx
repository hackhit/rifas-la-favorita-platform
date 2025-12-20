import { useQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';
import { useEffect } from 'react';

import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';

export const Route = createFileRoute('/admin/sorteos')({
  component: () => {
    const { token } = useAuth();

    useEffect(() => {
        // Auth check...
    }, [token]);

    const { data, isLoading, error } = useQuery({
      queryKey: ['admin', 'sorteos'],
      queryFn: async () => {
        const res = await api.get('/sorteos') as Response;
        return res.json();
      },
      enabled: !!token,
    });

    if (isLoading) return <div className="text-center py-20 text-white">Cargando sorteos...</div>;
    // Handle error gracefully or redirect
    if (error) return <div className="text-center py-20 text-red-400">Error al cargar sorteos.</div>;

    const sorteos = data?.data ?? [];

    return (
      <section className="max-w-5xl mx-auto p-6 bg-[#0a0a0c] rounded-2xl shadow-2xl text-white">
        <h2 className="text-3xl font-bold mb-6">Gestión de Sorteos</h2>
        {sorteos.length === 0 ? (
          <p>No hay sorteos creados.</p>
        ) : (
          <table className="w-full table-auto border border-white/10">
            <thead className="bg-white/5">
              <tr>
                <th className="p-2 text-left">Título</th>
                <th className="p-2 text-left">Precio</th>
                <th className="p-2 text-left">Estado</th>
              </tr>
            </thead>
            <tbody>
              {sorteos.map((s: any) => (
                <tr key={s.id} className="border-t border-white/5">
                  <td className="p-2">{s.attributes.title}</td>
                  <td className="p-2">${s.attributes.price}</td>
                  <td className="p-2">{s.attributes.active ? 'Activo' : 'Inactivo'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    );
  },
});
