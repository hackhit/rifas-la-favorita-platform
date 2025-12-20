import { createFileRoute, Link } from '@tanstack/react-router'
import { Lock, Eye, Database, Share2, Shield, UserCheck, Mail, Trash2 } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/privacidad')({
  component: PrivacidadPage,
  head: () => ({
    meta: [
      {
        title: 'Política de Privacidad | Rifas La Favorita',
      },
      {
        name: 'description',
        content: 'Conoce cómo protegemos tu información personal en Rifas La Favorita. Política de privacidad y manejo de datos de usuarios.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: 'https://www.lafavoritarifas.com/privacidad',
      },
    ],
  }),
})

function PrivacidadPage() {
  const sections = [
    {
      icon: <Database className="w-6 h-6" />,
      title: "Información que Recopilamos",
      content: [
        "Datos personales: nombre completo, cédula de identidad, fecha de nacimiento.",
        "Información de contacto: correo electrónico, número de teléfono, dirección.",
        "Datos de transacciones: historial de compras, métodos de pago utilizados.",
        "Información técnica: dirección IP, tipo de navegador, dispositivo utilizado.",
        "Cookies y tecnologías similares para mejorar la experiencia del usuario.",
      ]
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Uso de la Información",
      content: [
        "Procesar la compra de boletos y participación en sorteos.",
        "Verificar la identidad de los participantes y ganadores.",
        "Comunicar resultados de sorteos y promociones especiales.",
        "Mejorar nuestros servicios y experiencia del usuario.",
        "Cumplir con obligaciones legales y normativas aplicables.",
        "Prevenir fraudes y actividades ilícitas.",
      ]
    },
    {
      icon: <Share2 className="w-6 h-6" />,
      title: "Compartición de Datos",
      content: [
        "Procesadores de pago autorizados para completar transacciones.",
        "Autoridades gubernamentales cuando sea requerido por ley.",
        "Publicación de ganadores (solo nombre y ciudad, previo consentimiento).",
        "No vendemos ni alquilamos tu información personal a terceros.",
        "Proveedores de servicios bajo estrictos acuerdos de confidencialidad.",
      ]
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Seguridad de Datos",
      content: [
        "Encriptación SSL/TLS para todas las transmisiones de datos.",
        "Almacenamiento seguro con acceso restringido y autenticación.",
        "Monitoreo continuo contra amenazas y vulnerabilidades.",
        "Copias de seguridad regulares con protección adicional.",
        "Capacitación constante del personal en protección de datos.",
      ]
    },
    {
      icon: <UserCheck className="w-6 h-6" />,
      title: "Tus Derechos",
      content: [
        "Acceso: Solicitar copia de tus datos personales almacenados.",
        "Rectificación: Corregir información incorrecta o desactualizada.",
        "Eliminación: Solicitar la eliminación de tus datos (sujeto a obligaciones legales).",
        "Portabilidad: Recibir tus datos en formato estructurado y legible.",
        "Oposición: Oponerte al procesamiento de tus datos para fines específicos.",
      ]
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Cookies y Rastreo",
      content: [
        "Cookies esenciales: necesarias para el funcionamiento del sitio.",
        "Cookies analíticas: para entender cómo usas nuestro sitio (Google Analytics).",
        "Cookies de marketing: para mostrarte contenido relevante.",
        "Puedes gestionar las cookies desde la configuración de tu navegador.",
        "Al continuar navegando, aceptas el uso de cookies según esta política.",
      ]
    },
    {
      icon: <Trash2 className="w-6 h-6" />,
      title: "Retención de Datos",
      content: [
        "Datos de cuenta: mientras mantengas una cuenta activa con nosotros.",
        "Transacciones: mínimo 5 años por obligaciones fiscales y legales.",
        "Registros de ganadores: indefinidamente para fines de verificación.",
        "Datos de marketing: hasta que retires tu consentimiento.",
        "Logs de seguridad: máximo 12 meses.",
      ]
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Comunicaciones",
      content: [
        "Enviaremos notificaciones sobre tus sorteos y resultados.",
        "Información sobre nuevos sorteos y promociones (si aceptaste).",
        "Puedes darte de baja de comunicaciones promocionales en cualquier momento.",
        "Las comunicaciones transaccionales son obligatorias para participantes activos.",
      ]
    },
  ]

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-20 font-inter">
      <Helmet>
        <link rel="canonical" href="https://www.lafavoritarifas.com/privacidad" />
      </Helmet>
      
      {/* Hero Banner */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0c]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold uppercase tracking-widest">
            <Lock size={16} />
            <span>Protección de Datos</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black uppercase italic leading-none">
            Política de <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-blue-600">Privacidad</span>
          </h1>
          
          <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">
            Tu privacidad es nuestra prioridad. Conoce cómo protegemos tu información.
          </p>
          
          <p className="text-sm text-gray-500">
            Última actualización: 19 de Diciembre, 2025
          </p>
        </div>
      </section>

      {/* Quick Summary */}
      <section className="py-10 px-6 bg-blue-500/5 border-y border-blue-500/20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start gap-4 p-6 bg-blue-500/10 rounded-xl">
            <Shield className="w-8 h-8 text-blue-400 shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Resumen de Privacidad</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                En Rifas La Favorita, recopilamos solo la información necesaria para procesar tu participación en sorteos. 
                <strong className="text-white"> No vendemos tus datos a terceros</strong>. Usamos medidas de seguridad 
                de nivel bancario para proteger tu información. Tienes derecho a acceder, corregir o eliminar tus datos en cualquier momento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <div className="space-y-12">
          {sections.map((section, index) => (
            <div 
              key={index}
              className="p-8 bg-white/2 border border-white/5 rounded-xl hover:border-blue-500/30 transition-colors"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400">
                  {section.icon}
                </div>
                <h2 className="text-2xl font-black uppercase text-white">
                  {section.title}
                </h2>
              </div>
              
              <ul className="space-y-4">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex gap-3 text-gray-400 font-light leading-relaxed">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Contact for Privacy */}
      <section className="py-16 px-6 bg-[#0a0a0c] border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h3 className="text-2xl font-bold text-white">¿Preguntas sobre tu privacidad?</h3>
          <p className="text-gray-400">
            Si tienes dudas sobre cómo manejamos tus datos o deseas ejercer tus derechos, contáctanos.
          </p>
          <div className="p-6 bg-white/5 rounded-xl inline-block">
            <p className="text-gray-400 text-sm">Oficial de Protección de Datos</p>
            <p className="text-white font-bold text-lg">privacidad@lafavoritarifas.com</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link 
              to="/contacto" 
              className="px-8 py-4 bg-blue-500 text-white font-bold uppercase tracking-widest text-sm hover:bg-blue-400 transition-colors rounded"
            >
              Contactar Soporte
            </Link>
            <Link 
              to="/terminos" 
              className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/5 transition-colors rounded"
            >
              Ver Términos y Condiciones
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
