import { createFileRoute, Link } from '@tanstack/react-router'
import { HelpCircle, Search, MessageCircle, Phone, Mail, Book, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/ayuda')({
  component: AyudaPage,
  head: () => ({
    meta: [
      {
        title: 'Centro de Ayuda | Rifas La Favorita',
      },
      {
        name: 'description',
        content: 'Encuentra respuestas a tus preguntas sobre Rifas La Favorita. Guías, tutoriales y soporte para participar en nuestros sorteos.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: 'https://www.lafavoritarifas.com/ayuda',
      },
    ],
  }),
})

interface FAQItem {
  pregunta: string
  respuesta: string
}

interface Categoria {
  id: string
  nombre: string
  icono: React.ReactNode
  descripcion: string
  faqs: FAQItem[]
}

function AyudaPage() {
  const [busqueda, setBusqueda] = useState('')
  const [categoriaActiva, setCategoriaActiva] = useState<string | null>(null)

  const categorias: Categoria[] = [
    {
      id: 'compra',
      nombre: 'Compra de Boletos',
      icono: <Book className="w-6 h-6" />,
      descripcion: 'Todo sobre cómo comprar boletos para nuestros sorteos',
      faqs: [
        {
          pregunta: '¿Cómo compro un boleto?',
          respuesta: 'Para comprar un boleto: 1) Navega a la sección "Sorteos" y selecciona el sorteo de tu interés. 2) Haz clic en "Comprar Boleto". 3) Selecciona la cantidad de boletos. 4) Completa tus datos personales. 5) Realiza el pago mediante transferencia, Pago Móvil o Zelle. 6) Recibirás confirmación por WhatsApp con tu número de boleto.'
        },
        {
          pregunta: '¿Cuáles son los métodos de pago aceptados?',
          respuesta: 'Aceptamos: Transferencia bancaria (Banesco, Provincial, Venezuela, Mercantil), Pago Móvil, Zelle (pagos en USD), y efectivo en nuestra sede de Socopó. Todos los pagos deben ser verificados antes de asignar el boleto.'
        },
        {
          pregunta: '¿Puedo elegir mi número de boleto?',
          respuesta: 'En algunos sorteos ofrecemos la opción de seleccionar tu número preferido (sujeto a disponibilidad). Si no hay selección disponible, el sistema asigna un número aleatorio automáticamente.'
        },
        {
          pregunta: '¿Hay límite de boletos por persona?',
          respuesta: 'No hay límite establecido, puedes comprar tantos boletos como desees para aumentar tus probabilidades de ganar. Sin embargo, promovemos el juego responsable y te invitamos a establecer límites personales.'
        },
      ]
    },
    {
      id: 'sorteos',
      nombre: 'Sobre los Sorteos',
      icono: <HelpCircle className="w-6 h-6" />,
      descripcion: 'Información sobre cómo funcionan nuestros sorteos',
      faqs: [
        {
          pregunta: '¿Cómo se determina el ganador?',
          respuesta: 'Utilizamos los últimos 3 dígitos del premio mayor de la Lotería del Zulia 7A. Por ejemplo, si el número ganador de la lotería es 12.847, el boleto ganador será el 847. Este método garantiza total transparencia ya que es verificable públicamente.'
        },
        {
          pregunta: '¿Cuándo se realizan los sorteos?',
          respuesta: 'Los sorteos se realizan en la fecha publicada o cuando se venden todos los boletos disponibles, lo que ocurra primero. Siempre notificamos a los participantes con anticipación a través de WhatsApp y redes sociales.'
        },
        {
          pregunta: '¿Puedo participar desde otro país?',
          respuesta: 'Sí, aceptamos participantes internacionales. Los pagos pueden realizarse mediante Zelle para mayor comodidad. En caso de ganar, coordinamos la entrega del premio o su equivalente según el caso.'
        },
        {
          pregunta: '¿Qué pasa si el sorteo no se completa?',
          respuesta: 'Si un sorteo no alcanza el mínimo de boletos vendidos, se reprograma o se reembolsa el 100% del dinero a los participantes. Nunca te quedas sin tu dinero ni sin participación.'
        },
      ]
    },
    {
      id: 'premios',
      nombre: 'Premios y Entrega',
      icono: <MessageCircle className="w-6 h-6" />,
      descripcion: 'Todo sobre los premios y cómo reclamarlos',
      faqs: [
        {
          pregunta: '¿Cómo reclamo mi premio si gano?',
          respuesta: 'Te contactamos inmediatamente después del sorteo. Debes presentarte en nuestra sede de Socopó con: cédula de identidad original, comprobante de compra del boleto, y cuenta bancaria a tu nombre para premios en efectivo. Para vehículos, coordinamos una cita para la entrega oficial.'
        },
        {
          pregunta: '¿Cuánto tiempo tengo para reclamar?',
          respuesta: 'Tienes 30 días hábiles a partir de la fecha del sorteo para reclamar tu premio. Después de este período, el premio podría declararse en abandono según nuestros términos y condiciones.'
        },
        {
          pregunta: '¿Los vehículos vienen con papeles al día?',
          respuesta: 'Sí. Todos los vehículos se entregan con documentación legal completa: título de propiedad, certificado de origen, factura original, y libre de gravámenes. Los gastos de traspaso y registro corren por cuenta del ganador.'
        },
        {
          pregunta: '¿Puedo recibir el equivalente en efectivo?',
          respuesta: 'Normalmente no. Los premios se entregan tal como se anuncian. En casos excepcionales y previa evaluación, podría considerarse un acuerdo alternativo, pero no es la norma.'
        },
      ]
    },
    {
      id: 'cuenta',
      nombre: 'Mi Cuenta',
      icono: <Book className="w-6 h-6" />,
      descripcion: 'Gestión de tu cuenta y perfil',
      faqs: [
        {
          pregunta: '¿Cómo creo una cuenta?',
          respuesta: 'Haz clic en "Registrarme" en la esquina superior derecha. Completa tus datos personales (nombre, cédula, teléfono, email). Verifica tu email haciendo clic en el enlace que te enviamos. ¡Listo! Ya puedes participar en sorteos.'
        },
        {
          pregunta: '¿Cómo recupero mi contraseña?',
          respuesta: 'En la página de inicio de sesión, haz clic en "¿Olvidaste tu contraseña?". Ingresa tu email registrado y recibirás instrucciones para crear una nueva contraseña.'
        },
        {
          pregunta: '¿Cómo veo mis boletos comprados?',
          respuesta: 'Inicia sesión y ve a "Mis Tickets" en el menú. Allí verás todos tus boletos activos, histórico de participaciones, y resultados de sorteos pasados.'
        },
        {
          pregunta: '¿Puedo eliminar mi cuenta?',
          respuesta: 'Sí, puedes solicitar la eliminación de tu cuenta contactándonos. Ten en cuenta que perderás acceso a tu historial y cualquier boleto activo. El proceso tarda 7 días hábiles por verificación de seguridad.'
        },
      ]
    },
  ]

  const todasLasFaqs = categorias.flatMap(cat => 
    cat.faqs.map(faq => ({ ...faq, categoria: cat.nombre }))
  )

  const faqsFiltradas = busqueda 
    ? todasLasFaqs.filter(faq => 
        faq.pregunta.toLowerCase().includes(busqueda.toLowerCase()) ||
        faq.respuesta.toLowerCase().includes(busqueda.toLowerCase())
      )
    : []

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-20 font-inter">
      <Helmet>
        <link rel="canonical" href="https://www.lafavoritarifas.com/ayuda" />
      </Helmet>
      
      {/* Hero Banner */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0c]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-sm font-bold uppercase tracking-widest">
            <HelpCircle size={16} />
            <span>Soporte</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black uppercase italic leading-none">
            Centro de <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">Ayuda</span>
          </h1>
          
          <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">
            ¿Tienes dudas? Aquí encontrarás respuestas a las preguntas más frecuentes.
          </p>
          
          {/* Search */}
          <div className="max-w-xl mx-auto pt-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Escribe tu pregunta..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 text-lg"
              />
            </div>
            
            {/* Search Results */}
            {busqueda && (
              <div className="mt-4 text-left space-y-3">
                {faqsFiltradas.length > 0 ? (
                  faqsFiltradas.slice(0, 5).map((faq, index) => (
                    <div 
                      key={index}
                      className="p-4 bg-white/5 border border-white/10 rounded-lg hover:border-amber-500/30 cursor-pointer transition-colors"
                    >
                      <p className="text-white font-medium">{faq.pregunta}</p>
                      <p className="text-xs text-amber-500 mt-1">{faq.categoria}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400 text-center py-4">
                    No encontramos resultados. Intenta con otras palabras o contacta a soporte.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-10 px-6 bg-[#0a0a0c] border-y border-white/5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          <Link 
            to="/contacto"
            className="p-6 bg-white/2 border border-white/5 rounded-xl flex items-center gap-4 hover:border-amber-500/30 transition-colors group"
          >
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <Phone className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="font-bold text-white group-hover:text-amber-400 transition-colors">WhatsApp</p>
              <p className="text-sm text-gray-400">Respuesta inmediata</p>
            </div>
          </Link>
          
          <Link 
            to="/contacto"
            className="p-6 bg-white/2 border border-white/5 rounded-xl flex items-center gap-4 hover:border-amber-500/30 transition-colors group"
          >
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Mail className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="font-bold text-white group-hover:text-amber-400 transition-colors">Email</p>
              <p className="text-sm text-gray-400">soporte@lafavoritarifas.com</p>
            </div>
          </Link>
          
          <Link 
            to="/contacto"
            className="p-6 bg-white/2 border border-white/5 rounded-xl flex items-center gap-4 hover:border-amber-500/30 transition-colors group"
          >
            <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <p className="font-bold text-white group-hover:text-amber-400 transition-colors">Chat en Vivo</p>
              <p className="text-sm text-gray-400">Lun-Sáb 8am-6pm</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-black uppercase text-white mb-8">Categorías de Ayuda</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {categorias.map((categoria) => (
            <div 
              key={categoria.id}
              className="bg-white/2 border border-white/5 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setCategoriaActiva(categoriaActiva === categoria.id ? null : categoria.id)}
                className="w-full p-6 flex items-center justify-between hover:bg-white/2 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center text-amber-500">
                    {categoria.icono}
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-white">{categoria.nombre}</h3>
                    <p className="text-sm text-gray-400">{categoria.descripcion}</p>
                  </div>
                </div>
                <ChevronDown 
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    categoriaActiva === categoria.id ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              
              {categoriaActiva === categoria.id && (
                <div className="px-6 pb-6 space-y-4">
                  {categoria.faqs.map((faq, faqIndex) => (
                    <details 
                      key={faqIndex}
                      className="group bg-white/2 rounded-lg"
                    >
                      <summary className="p-4 cursor-pointer flex justify-between items-center text-white hover:text-amber-400 transition-colors">
                        {faq.pregunta}
                        <ChevronDown className="w-4 h-4 transform group-open:rotate-180 transition-transform" />
                      </summary>
                      <div className="px-4 pb-4 text-gray-400 text-sm leading-relaxed">
                        {faq.respuesta}
                      </div>
                    </details>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Still Need Help */}
      <section className="py-16 px-6 bg-[#0a0a0c] border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h3 className="text-2xl font-bold text-white">¿No encontraste lo que buscabas?</h3>
          <p className="text-gray-400">
            Nuestro equipo de soporte está disponible para ayudarte con cualquier consulta.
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
