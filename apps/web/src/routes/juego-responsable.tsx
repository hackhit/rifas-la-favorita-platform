import { createFileRoute, Link } from '@tanstack/react-router'
import { Heart, AlertTriangle, Phone, BookOpen, Users, HelpCircle, CheckCircle, XCircle } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/juego-responsable')({
  component: JuegoResponsablePage,
  head: () => ({
    meta: [
      {
        title: 'Juego Responsable | Rifas La Favorita',
      },
      {
        name: 'description',
        content: 'Rifas La Favorita promueve el juego responsable. Conoce nuestras medidas de protección, recursos de ayuda y cómo participar de manera saludable.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: 'https://www.lafavoritarifas.com/juego-responsable',
      },
    ],
  }),
})

function JuegoResponsablePage() {
  const señalesAlerta = [
    "Gastas más dinero del que puedes permitirte en sorteos",
    "Pides dinero prestado para comprar boletos",
    "Descuidas responsabilidades por participar en sorteos",
    "Te sientes ansioso cuando no participas en un sorteo",
    "Mientes a familiares sobre cuánto gastas",
    "Participar en sorteos afecta tu estado de ánimo",
  ]

  const consejosResponsables = [
    {
      icon: <CheckCircle className="w-5 h-5 text-green-500" />,
      text: "Establece un presupuesto mensual para sorteos y respétalo"
    },
    {
      icon: <CheckCircle className="w-5 h-5 text-green-500" />,
      text: "Participa solo con dinero que puedes perder"
    },
    {
      icon: <CheckCircle className="w-5 h-5 text-green-500" />,
      text: "Ve los sorteos como entretenimiento, no como inversión"
    },
    {
      icon: <CheckCircle className="w-5 h-5 text-green-500" />,
      text: "Toma descansos regulares si participas frecuentemente"
    },
    {
      icon: <XCircle className="w-5 h-5 text-red-500" />,
      text: "No intentes recuperar pérdidas comprando más boletos"
    },
    {
      icon: <XCircle className="w-5 h-5 text-red-500" />,
      text: "No uses dinero destinado a gastos esenciales"
    },
  ]

  const recursos = [
    {
      nombre: "Línea de Ayuda Venezuela",
      telefono: "0800-AYUDA-00",
      descripcion: "Línea gratuita de apoyo psicológico 24/7",
      disponible: "24 horas"
    },
    {
      nombre: "Consejo de Protección del Niño y Adolescente",
      telefono: "0800-FAMILIA",
      descripcion: "Apoyo para familias afectadas",
      disponible: "Lunes a Viernes 8am-5pm"
    },
  ]

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-20 font-inter">
      <Helmet>
        <link rel="canonical" href="https://www.lafavoritarifas.com/juego-responsable" />
      </Helmet>
      
      {/* Hero Banner */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0c]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-bold uppercase tracking-widest">
            <Heart size={16} />
            <span>Bienestar del Usuario</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black uppercase italic leading-none">
            Juego <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-green-600">Responsable</span>
          </h1>
          
          <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">
            En Rifas La Favorita nos importa tu bienestar. Promovemos la participación consciente y saludable.
          </p>
        </div>
      </section>

      {/* Commitment Banner */}
      <section className="py-10 px-6 bg-green-500/5 border-y border-green-500/20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start gap-4 p-6 bg-green-500/10 rounded-xl">
            <Heart className="w-8 h-8 text-green-400 shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Nuestro Compromiso</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Rifas La Favorita está comprometida con el juego responsable. Implementamos medidas de protección 
                y proporcionamos recursos para quienes puedan necesitar ayuda. <strong className="text-white">Los sorteos 
                deben ser entretenimiento, nunca un problema.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Healthy Participation Tips */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <BookOpen className="w-8 h-8 text-amber-500" />
          <h2 className="text-3xl font-black uppercase text-white">Participación Saludable</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          {consejosResponsables.map((consejo, index) => (
            <div 
              key={index}
              className="flex items-start gap-3 p-4 bg-white/2 border border-white/5 rounded-lg"
            >
              {consejo.icon}
              <span className="text-gray-300">{consejo.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Warning Signs */}
      <section className="py-16 px-6 bg-[#0a0a0c]">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <AlertTriangle className="w-8 h-8 text-yellow-500" />
            <h2 className="text-3xl font-black uppercase text-white">Señales de Alerta</h2>
          </div>
          
          <p className="text-gray-400 mb-8">
            Si identificas alguna de estas señales en ti o en alguien cercano, es importante buscar ayuda:
          </p>
          
          <div className="grid md:grid-cols-2 gap-4">
            {señalesAlerta.map((señal, index) => (
              <div 
                key={index}
                className="flex items-start gap-3 p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-lg"
              >
                <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                <span className="text-gray-300">{señal}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Protection Tools */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Users className="w-8 h-8 text-blue-500" />
          <h2 className="text-3xl font-black uppercase text-white">Herramientas de Protección</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-white/2 border border-white/5 rounded-xl">
            <h3 className="text-xl font-bold text-white mb-4">Límites de Gasto</h3>
            <p className="text-gray-400 mb-4">
              Puedes establecer límites diarios, semanales o mensuales en tu cuenta para controlar tu participación.
            </p>
            <Link 
              to="/perfil" 
              className="text-blue-400 hover:text-blue-300 text-sm font-bold"
            >
              Configurar límites →
            </Link>
          </div>
          
          <div className="p-6 bg-white/2 border border-white/5 rounded-xl">
            <h3 className="text-xl font-bold text-white mb-4">Autoexclusión</h3>
            <p className="text-gray-400 mb-4">
              Si necesitas un descanso, puedes solicitar autoexclusión temporal o permanente de nuestros sorteos.
            </p>
            <Link 
              to="/contacto" 
              className="text-blue-400 hover:text-blue-300 text-sm font-bold"
            >
              Solicitar autoexclusión →
            </Link>
          </div>
          
          <div className="p-6 bg-white/2 border border-white/5 rounded-xl">
            <h3 className="text-xl font-bold text-white mb-4">Historial de Actividad</h3>
            <p className="text-gray-400 mb-4">
              Revisa tu historial completo de participación para mantener el control de tus gastos.
            </p>
            <Link 
              to="/mis-tickets" 
              className="text-blue-400 hover:text-blue-300 text-sm font-bold"
            >
              Ver mi historial →
            </Link>
          </div>
          
          <div className="p-6 bg-white/2 border border-white/5 rounded-xl">
            <h3 className="text-xl font-bold text-white mb-4">Recordatorios</h3>
            <p className="text-gray-400 mb-4">
              Activa recordatorios para pausas durante sesiones de compra prolongadas.
            </p>
            <Link 
              to="/perfil" 
              className="text-blue-400 hover:text-blue-300 text-sm font-bold"
            >
              Activar recordatorios →
            </Link>
          </div>
        </div>
      </section>

      {/* Help Resources */}
      <section className="py-16 px-6 bg-[#0a0a0c] border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Phone className="w-8 h-8 text-red-500" />
            <h2 className="text-3xl font-black uppercase text-white">Recursos de Ayuda</h2>
          </div>
          
          <p className="text-gray-400 mb-8">
            Si tú o alguien que conoces necesita ayuda, estos recursos están disponibles:
          </p>
          
          <div className="space-y-4">
            {recursos.map((recurso, index) => (
              <div 
                key={index}
                className="p-6 bg-red-500/5 border border-red-500/20 rounded-xl flex flex-col md:flex-row md:items-center gap-4 md:gap-8"
              >
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white">{recurso.nombre}</h3>
                  <p className="text-gray-400 text-sm">{recurso.descripcion}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-red-400">{recurso.telefono}</p>
                  <p className="text-xs text-gray-500">{recurso.disponible}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <HelpCircle className="w-8 h-8 text-amber-500" />
          <h2 className="text-3xl font-black uppercase text-white">Preguntas Frecuentes</h2>
        </div>
        
        <div className="space-y-4">
          <details className="group p-6 bg-white/2 border border-white/5 rounded-xl">
            <summary className="flex justify-between items-center cursor-pointer text-white font-bold">
              ¿Cómo establezco un límite de gasto?
              <span className="transform group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <p className="mt-4 text-gray-400">
              Ingresa a tu perfil, ve a la sección "Configuración de cuenta" y encontrarás las opciones 
              para establecer límites diarios, semanales o mensuales. Una vez establecido, no podrás 
              superarlo aunque lo intentes.
            </p>
          </details>
          
          <details className="group p-6 bg-white/2 border border-white/5 rounded-xl">
            <summary className="flex justify-between items-center cursor-pointer text-white font-bold">
              ¿Puedo revertir la autoexclusión?
              <span className="transform group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <p className="mt-4 text-gray-400">
              La autoexclusión temporal tiene un período de "enfriamiento" de 7 días antes de poder 
              reactivar tu cuenta. La autoexclusión permanente requiere contactar a nuestro equipo 
              después de 6 meses mínimo.
            </p>
          </details>
          
          <details className="group p-6 bg-white/2 border border-white/5 rounded-xl">
            <summary className="flex justify-between items-center cursor-pointer text-white font-bold">
              ¿Los sorteos están regulados?
              <span className="transform group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <p className="mt-4 text-gray-400">
              Sí. Rifas La Favorita opera bajo las regulaciones venezolanas aplicables y utilizamos 
              la Lotería del Zulia como mecanismo transparente para determinar ganadores, garantizando 
              imparcialidad en todos los sorteos.
            </p>
          </details>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-[#0a0a0c] border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h3 className="text-2xl font-bold text-white">¿Necesitas hablar con alguien?</h3>
          <p className="text-gray-400">
            Nuestro equipo de soporte está capacitado para orientarte hacia los recursos apropiados.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contacto" 
              className="px-8 py-4 bg-green-500 text-white font-bold uppercase tracking-widest text-sm hover:bg-green-400 transition-colors rounded"
            >
              Contactar Soporte
            </Link>
            <Link 
              to="/" 
              className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/5 transition-colors rounded"
            >
              Volver al Inicio
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
