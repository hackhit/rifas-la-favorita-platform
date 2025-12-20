import { createFileRoute, Link } from '@tanstack/react-router'
import { FileText, Shield, AlertTriangle, CheckCircle, Scale, Clock } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/terminos')({
  component: TerminosPage,
  head: () => ({
    meta: [
      {
        title: 'Términos y Condiciones | Rifas La Favorita',
      },
      {
        name: 'description',
        content: 'Conoce los términos y condiciones de participación en los sorteos de Rifas La Favorita. Información legal completa sobre nuestros servicios.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: 'https://www.lafavoritarifas.com/terminos',
      },
    ],
  }),
})

function TerminosPage() {
  const sections = [
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Aceptación de Términos",
      content: [
        "Al participar en cualquier sorteo de Rifas La Favorita, usted acepta estos términos y condiciones en su totalidad.",
        "Rifas La Favorita se reserva el derecho de modificar estos términos en cualquier momento, publicando las actualizaciones en este sitio web.",
        "Es responsabilidad del usuario revisar periódicamente estos términos para estar al tanto de cualquier cambio.",
      ]
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Elegibilidad",
      content: [
        "Deben ser mayores de 18 años para participar en nuestros sorteos.",
        "Los participantes deben ser residentes de Venezuela o estar legalmente autorizados para participar desde su país de origen.",
        "Empleados de Rifas La Favorita y sus familiares directos no pueden participar en los sorteos.",
        "La compra de boletos está sujeta a verificación de identidad.",
      ]
    },
    {
      icon: <Scale className="w-6 h-6" />,
      title: "Compra de Boletos",
      content: [
        "Cada boleto tiene un precio fijo establecido para cada sorteo específico.",
        "Los pagos se procesan a través de métodos seguros incluyendo transferencias bancarias, Pago Móvil y Zelle.",
        "Una vez confirmada la compra, no se aceptan devoluciones ni cancelaciones.",
        "El número de boleto asignado es aleatorio y no puede ser seleccionado por el comprador salvo disponibilidad específica.",
      ]
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Realización del Sorteo",
      content: [
        "Los sorteos se realizan en las fechas publicadas o al completarse la venta de todos los boletos.",
        "El resultado se determina basándose en los últimos tres dígitos del premio mayor del Zulia 7A.",
        "El sorteo es transmitido en vivo a través de nuestras redes sociales oficiales.",
        "Los resultados son definitivos e inapelables.",
      ]
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Entrega de Premios",
      content: [
        "Los ganadores tienen 30 días hábiles para reclamar su premio presentando identificación válida.",
        "El premio se entrega en nuestra sede de Socopó, Estado Barinas.",
        "Para vehículos, se entregan con documentación legal completa y libre de gravámenes.",
        "Los impuestos y trámites legales adicionales corren por cuenta del ganador.",
      ]
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: "Limitación de Responsabilidad",
      content: [
        "Rifas La Favorita no se hace responsable por errores en datos proporcionados por el participante.",
        "No nos responsabilizamos por fallas en servicios de terceros (bancos, telecomunicaciones, etc.).",
        "La participación en nuestros sorteos es voluntaria y bajo riesgo del participante.",
        "Cualquier disputa será resuelta bajo las leyes de la República Bolivariana de Venezuela.",
      ]
    },
  ]

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-20 font-inter">
      <Helmet>
        <link rel="canonical" href="https://www.lafavoritarifas.com/terminos" />
      </Helmet>
      
      {/* Hero Banner */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0c]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-sm font-bold uppercase tracking-widest">
            <FileText size={16} />
            <span>Información Legal</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black uppercase italic leading-none">
            Términos y <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">Condiciones</span>
          </h1>
          
          <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">
            Todo lo que necesitas saber sobre la participación en nuestros sorteos
          </p>
          
          <p className="text-sm text-gray-500">
            Última actualización: 19 de Diciembre, 2025
          </p>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <div className="space-y-12">
          {sections.map((section, index) => (
            <div 
              key={index}
              className="p-8 bg-white/2 border border-white/5 rounded-xl hover:border-amber-500/30 transition-colors"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center text-amber-500">
                  {section.icon}
                </div>
                <h2 className="text-2xl font-black uppercase text-white">
                  {index + 1}. {section.title}
                </h2>
              </div>
              
              <ul className="space-y-4">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex gap-3 text-gray-400 font-light leading-relaxed">
                    <span className="text-amber-500 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Box */}
      <section className="py-16 px-6 bg-[#0a0a0c] border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h3 className="text-2xl font-bold text-white">¿Tienes dudas sobre los términos?</h3>
          <p className="text-gray-400">
            Nuestro equipo está disponible para aclarar cualquier consulta sobre estas condiciones.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contacto" 
              className="px-8 py-4 bg-amber-500 text-black font-bold uppercase tracking-widest text-sm hover:bg-amber-400 transition-colors rounded"
            >
              Contactar Soporte
            </Link>
            <Link 
              to="/nosotros" 
              className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/5 transition-colors rounded"
            >
              Conocer más sobre nosotros
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
