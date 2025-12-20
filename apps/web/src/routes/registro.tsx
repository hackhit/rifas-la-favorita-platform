import { TanStackDevtools } from '@tanstack/react-devtools';
import { useForm } from '@tanstack/react-form';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';

import { api } from '@/lib/api';
import Footer from '@/components/Footer';

export const Route = createFileRoute('/registro')({
  head: () => ({
    links: [
      {
        rel: 'canonical',
        href: 'https://www.lafavoritarifas.com/registro',
      },
    ],
  }),
  component: () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const form = useForm({
      defaultValues: {
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
      },
      onSubmit: async ({ value }) => {
        if (value.password !== value.confirmPassword) {
            alert("Las contraseñas no coinciden");
            return;
        }
        setStatus('loading');
        try {
          await api.post('/auth/local/register', {
            username: value.username,
            email: value.email,
            password: value.password,
          });
          setStatus('success');
          setTimeout(() => navigate({ to: '/login' }), 1500);
        } catch (e) {
          console.error(e);
          setStatus('error');
        }
      },
    });

    return (
      <div className="flex flex-col min-h-screen bg-[#050505] text-white">
        <div className="flex-1 max-w-2xl mx-auto w-full p-6 pt-24 pb-12">
          <section className="bg-[#0a0a0c] p-6 rounded-2xl shadow-2xl">
            <h1 className="text-3xl font-bold mb-4">Crear cuenta</h1>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                void form.handleSubmit();
              }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">Usuario</label>
                <form.Field
                  name="username"
                  children={(field) => (
                    <input
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded p-2 text-white"
                    />
                  )}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">Correo</label>
                <form.Field
                  name="email"
                  children={(field) => (
                    <input
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      type="email"
                      className="w-full bg-white/5 border border-white/10 rounded p-2 text-white"
                    />
                  )}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">Contraseña</label>
                <form.Field
                  name="password"
                  children={(field) => (
                    <input
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      type="password"
                      className="w-full bg-white/5 border border-white/10 rounded p-2 text-white"
                    />
                  )}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">Confirmar contraseña</label>
                <form.Field
                  name="confirmPassword"
                  children={(field) => (
                    <input
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      type="password"
                      className="w-full bg-white/5 border border-white/10 rounded p-2 text-white"
                    />
                  )}
                />
              </div>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded transition disabled:opacity-50"
              >
                {status === 'loading' ? 'Registrando…' : 'Crear cuenta'}
              </button>
            </form>
            {status === 'success' && <p className="mt-4 text-green-400">Registro exitoso! Redirigiendo…</p>}
            {status === 'error' && <p className="mt-4 text-red-400">Error al registrar. Revisa los datos.</p>}
            <TanStackDevtools />
          </section>
        </div>
        <Footer />
      </div>
    );
  },
});
