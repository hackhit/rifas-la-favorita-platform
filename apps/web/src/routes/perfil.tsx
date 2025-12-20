import { useState } from 'react'
import { useForm } from '@tanstack/react-form'
import { createFileRoute } from '@tanstack/react-router'
import { User, Mail, Lock, LogOut, Save, Loader2, AlertCircle, CheckCircle } from 'lucide-react'

import { requireAuth, useAuth, ProfileSkeleton } from '@/features/auth'
import { api } from '@/lib/api'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/perfil')({
  // Require authentication - redirects to /login if not authenticated
  beforeLoad: () => requireAuth(),
  
  // Show skeleton while loading auth state
  pendingComponent: ProfileSkeleton,
  
  head: () => ({
    meta: [
      { title: 'Mi Perfil | Rifas La Favorita' },
      { name: 'description', content: 'Administra tu perfil, actualiza tu información y revisa tu historial de tickets.' },
    ],
    links: [
      { rel: 'canonical', href: 'https://www.lafavoritarifas.com/perfil' },
    ],
  }),
  
  component: ProfilePage,
})

function ProfilePage() {
  const { user, logout } = useAuth()
  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      username: user?.username ?? '',
      email: user?.email ?? '',
      password: '',
    },
    onSubmit: async ({ value }) => {
      setStatus('saving')
      setErrorMessage(null)
      
      try {
        await api.put('/users/me', {
          username: value.username,
          email: value.email,
          ...(value.password && { password: value.password }),
        })
        
        setStatus('success')
        
        // Reset success state after 3 seconds
        setTimeout(() => setStatus('idle'), 3000)
      } catch (_err) {
        setStatus('error')
        setErrorMessage('Error al actualizar el perfil. Intenta de nuevo.')
      }
    },
  })

  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-white">
      <div className="flex-1 max-w-2xl mx-auto w-full p-6 pt-24 pb-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black uppercase italic text-white mb-2">
            Mi <span className="text-amber-500">Perfil</span>
          </h1>
          <p className="text-gray-400">
            Administra tu información personal
          </p>
        </div>

        {/* Profile Card */}
        <section className="bg-[#0a0a0c] p-8 rounded-2xl shadow-xl border border-white/5">
          {/* User Avatar Section */}
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-white/10">
            <div className="w-20 h-20 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
              <User className="w-10 h-10 text-amber-500" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                {user?.username || 'Usuario'}
              </h2>
              <p className="text-gray-400 text-sm">
                {user?.email || 'email@ejemplo.com'}
              </p>
              {user?.role && (
                <span className="inline-block mt-2 px-3 py-1 bg-amber-500/10 text-amber-500 text-xs font-bold uppercase rounded-full">
                  {user.role.name || user.role.type}
                </span>
              )}
            </div>
          </div>

          {/* Status Messages */}
          {status === 'success' && (
            <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <p className="text-green-400 text-sm">Perfil actualizado correctamente</p>
            </div>
          )}

          {status === 'error' && errorMessage && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <p className="text-red-400 text-sm">{errorMessage}</p>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              e.stopPropagation()
              void form.handleSubmit()
            }}
            className="space-y-6"
          >
            {/* Username Field */}
            <form.Field
              name="username"
              children={(field) => (
                <div className="space-y-2">
                  <label 
                    htmlFor={field.name}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300"
                  >
                    <User className="w-4 h-4" />
                    Nombre de usuario
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                  />
                </div>
              )}
            />

            {/* Email Field */}
            <form.Field
              name="email"
              children={(field) => (
                <div className="space-y-2">
                  <label 
                    htmlFor={field.name}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300"
                  >
                    <Mail className="w-4 h-4" />
                    Correo electrónico
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="email"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                  />
                </div>
              )}
            />

            {/* Password Field */}
            <form.Field
              name="password"
              children={(field) => (
                <div className="space-y-2">
                  <label 
                    htmlFor={field.name}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300"
                  >
                    <Lock className="w-4 h-4" />
                    Nueva contraseña
                    <span className="text-gray-500 font-normal">(opcional)</span>
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder="Dejar en blanco para mantener la actual"
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder:text-gray-500 focus:border-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                  />
                </div>
              )}
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === 'saving'}
              className="w-full py-4 bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/50 text-black font-black uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 disabled:cursor-not-allowed"
            >
              {status === 'saving' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Guardando...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Guardar cambios
                </>
              )}
            </button>
          </form>

          {/* Logout Button */}
          <div className="mt-8 pt-8 border-t border-white/10">
            <button
              onClick={logout}
              className="w-full py-4 bg-red-600/10 hover:bg-red-600/20 border border-red-500/30 text-red-400 font-bold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <LogOut className="w-5 h-5" />
              Cerrar sesión
            </button>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}

