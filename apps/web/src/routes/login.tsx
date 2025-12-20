import { useState } from 'react'
import { useForm } from '@tanstack/react-form'
import { createFileRoute, useNavigate, useSearch } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import { LogIn, AlertCircle, Loader2 } from 'lucide-react'

import { redirectIfAuthenticated, useAuth, PageLoading } from '@/features/auth'
import Footer from '@/components/Footer'

// Search params type
interface LoginSearch {
  redirect?: string
}

export const Route = createFileRoute('/login')({
  // Validate search params
  validateSearch: (search: Record<string, unknown>): LoginSearch => ({
    redirect: typeof search.redirect === 'string' ? search.redirect : undefined,
  }),
  
  // Redirect if already authenticated
  beforeLoad: ({ search }) => {
    redirectIfAuthenticated(search.redirect)
  },
  
  // Loading state while checking auth
  pendingComponent: PageLoading,
  
  head: () => ({
    meta: [
      { title: 'Iniciar Sesión | Rifas La Favorita' },
      { name: 'description', content: 'Inicia sesión en tu cuenta de Rifas La Favorita para ver tus tickets y participar en sorteos.' },
    ],
    links: [
      { rel: 'canonical', href: 'https://www.lafavoritarifas.com/login' },
    ],
  }),
  
  component: LoginPage,
})

function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const { redirect } = useSearch({ from: '/login' })
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm({
    defaultValues: { email: '', password: '' },
    onSubmit: async ({ value }) => {
      setError(null)
      setIsSubmitting(true)
      
      try {
        const res = await login(value.email, value.password)
        
        if (res?.jwt) {
          // Navigate to redirect path or home
          navigate({ to: redirect || '/' })
        } else {
          setError(res?.error?.message || 'Credenciales incorrectas')
        }
      } catch (_err) {
        setError('Error de conexión. Intenta de nuevo.')
      } finally {
        setIsSubmitting(false)
      }
    },
  })

  return (
    <div className="flex min-h-screen flex-col bg-[#050505]">
      <div className="flex-1 flex items-center justify-center pt-24 pb-12 px-6">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 mb-4">
              <LogIn className="w-8 h-8 text-amber-500" />
            </div>
            <h1 className="text-3xl font-black uppercase italic text-white mb-2">
              Iniciar <span className="text-amber-500">Sesión</span>
            </h1>
            <p className="text-gray-400">
              Accede a tu cuenta para ver tus tickets
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              e.stopPropagation()
              void form.handleSubmit()
            }}
            className="bg-[#0a0a0c] rounded-2xl p-8 border border-white/5 shadow-xl"
          >
            <div className="space-y-5">
              {/* Email Field */}
              <form.Field
                name="email"
                children={(field) => (
                  <div className="space-y-2">
                    <label 
                      htmlFor={field.name}
                      className="block text-sm font-medium text-gray-300"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type="email"
                      autoComplete="email"
                      required
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="tu@email.com"
                      className="w-full rounded-xl bg-white/5 border border-white/10 p-4 text-white placeholder:text-gray-500 focus:border-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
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
                      className="block text-sm font-medium text-gray-300"
                    >
                      Contraseña
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type="password"
                      autoComplete="current-password"
                      required
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl bg-white/5 border border-white/10 p-4 text-white placeholder:text-gray-500 focus:border-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                    />
                  </div>
                )}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-8 py-4 bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/50 text-black font-black uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Ingresando...
                </>
              ) : (
                'Ingresar'
              )}
            </button>

            {/* Register Link */}
            <p className="mt-6 text-center text-gray-400 text-sm">
              ¿No tienes cuenta?{' '}
              <Link 
                to="/registro" 
                className="text-amber-500 hover:text-amber-400 font-bold transition-colors"
              >
                Regístrate aquí
              </Link>
            </p>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  )
}

