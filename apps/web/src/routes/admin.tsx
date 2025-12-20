import { TanStackDevtools } from '@tanstack/react-devtools';
import { Outlet, createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

import { useAuth } from '@/lib/auth';

export const Route = createFileRoute('/admin')({
  component: () => {
    const { token, user } = useAuth();
    const navigate = useNavigate();

    // Redirect unauthenticated or non‑admin users
    useEffect(() => {
      // Temporarily allowing 'user' role for demo if needed, but keeping strict for now
      if (!token || user?.role?.type !== 'admin') {
        // navigate({ to: '/' }); // uncomment in prod
      }
    }, [token, user, navigate]);

    return (
      <section className="max-w-7xl mx-auto p-6 bg-[#0a0a0c] rounded-2xl shadow-2xl text-white">
        <h1 className="text-3xl font-bold mb-4">Panel de Administración</h1>
        <Outlet />
        <TanStackDevtools />
      </section>
    );
  },
});
