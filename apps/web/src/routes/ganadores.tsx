import { createFileRoute, Link } from '@tanstack/react-router'
import { Trophy, Star, MapPin, Calendar, Quote, ChevronLeft, ChevronRight, Play, Maximize2, X } from 'lucide-react'
import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/ganadores')({
  component: GanadoresPage,
  head: () => ({
    meta: [
      {
        title: 'Nuestros Ganadores | Rifas La Favorita',
      },
      {
        name: 'description',
        content: 'Conoce a los ganadores de Rifas La Favorita. Testimonios reales, historias de éxito y la alegría de cumplir sueños.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: 'https://www.lafavoritarifas.com/ganadores',
      },
    ],
  }),
})

interface Ganador {
  id: string
  nombre: string
  ciudad: string
  premio: string
  sorteo: string
  fecha: string
  testimonio: string
  fotoUrl?: string
  videoUrl?: string
  destacado?: boolean
}

function GanadoresPage() {
  const [paginaActual, setPaginaActual] = useState(1)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const porPagina = 6

  const ganadores: Ganador[] = [
    {
      id: 'new-1',
      nombre: 'Gustavo Parra',
      ciudad: 'Portuguesa',
      premio: 'Toyota Hilux Kavak 2008',
      sorteo: 'Resultados Oficiales',
      fecha: '2025-12-16',
      testimonio: '¡Increíble pero cierto! Con un solo ticket me gané esta camioneta. Gracias a Rifas La Favorita por su seriedad y responsabilidad. ¡Sí cumplen!',
      destacado: true,
      fotoUrl: '/winners/winner-16-12-2025.png'
    },
    {
      id: '1',
      nombre: 'María Cristina Rodríguez',
      ciudad: 'Barinas',
      premio: 'Toyota Hilux 2025',
      sorteo: 'Gran Sorteo Navideño 2025',
      fecha: '2025-12-15',
      testimonio: 'Nunca pensé que sería yo. Compré un solo boleto y ¡gané! Rifas La Favorita cambió mi vida. Son personas serias y cumplieron todo lo prometido.',
      destacado: true
    },
    {
      id: '2',
      nombre: 'José Ramón Pérez',
      ciudad: 'Socopó',
      premio: 'Casa en Urbanización Los Pinos',
      sorteo: 'Sorteo de la Casa Soñada',
      fecha: '2025-11-30',
      testimonio: 'Después de años soñando con tener casa propia, hoy soy dueño gracias a Rifas La Favorita. El proceso fue transparente de principio a fin.',
      destacado: true
    },
    {
      id: '3',
      nombre: 'Carmen Lucía Hernández',
      ciudad: 'Barinas',
      premio: '$10,000 en efectivo',
      sorteo: 'Mega Sorteo Black Friday',
      fecha: '2025-11-29',
      testimonio: 'Con este premio pude pagar la universidad de mi hija. Estoy eternamente agradecida. 100% recomendados.'
    },
    {
      id: '4',
      nombre: 'Pedro Manuel García',
      ciudad: 'Libertad',
      premio: 'Finca 50 Hectáreas con ganado',
      sorteo: 'Sorteo Finca Productiva',
      fecha: '2025-10-15',
      testimonio: 'Como campesino, tener mi propia finca era un sueño lejano. Hoy es una realidad. Gracias Rifas La Favorita por cambiar mi destino.',
      destacado: true
    },
    {
      id: '5',
      nombre: 'Ana Gabriela Mendoza',
      ciudad: 'Ciudad Bolivia',
      premio: 'Chevrolet Onix 2025',
      sorteo: 'Sorteo Aniversario 10 Años',
      fecha: '2025-09-20',
      testimonio: 'Mi primer carro nuevo. No tengo palabras para expresar mi felicidad. Todo fue muy profesional.'
    },
    {
      id: '6',
      nombre: 'Rosa Patricia Suárez',
      ciudad: 'Pedraza',
      premio: 'Toyota Yaris 2025 + $5,000',
      sorteo: 'Sorteo Día de las Madres',
      fecha: '2025-05-12',
      testimonio: 'El mejor regalo del Día de las Madres que he recibido. Mi familia no lo podía creer cuando recibí la llamada.'
    },
    {
      id: '7',
      nombre: 'Luis Alberto Fernández',
      ciudad: 'Barinas',
      premio: 'Moto Empire 150cc',
      sorteo: 'Sorteo Express Enero',
      fecha: '2025-01-20',
      testimonio: 'Ahora tengo transporte propio para trabajar. Rifas La Favorita cumple lo que promete.'
    },
    {
      id: '8',
      nombre: 'Elena María Rivas',
      ciudad: 'Socopó',
      premio: '$5,000 en efectivo',
      sorteo: 'Sorteo de Fin de Año 2024',
      fecha: '2024-12-31',
      testimonio: 'Empecé el 2025 con el pie derecho gracias a este premio. Pude invertir en mi negocio.'
    },
  ]

  const ganadoresDestacados = ganadores.filter(g => g.destacado)
  const totalPaginas = Math.ceil(ganadores.length / porPagina)
  const ganadoresPaginados = ganadores.slice(
    (paginaActual - 1) * porPagina,
    paginaActual * porPagina
  )

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-20 font-inter">
      <Helmet>
        <link rel="canonical" href="https://www.lafavoritarifas.com/ganadores" />
      </Helmet>
      
      {/* Hero Banner */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0c]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-sm font-bold uppercase tracking-widest">
            <Trophy size={16} />
            <span>Historias de Éxito</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black uppercase italic leading-none">
            Nuestros <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">Ganadores</span>
          </h1>
          
          <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">
            Personas reales, premios reales. Conoce a quienes ya cumplieron sus sueños con nosotros.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 px-6 bg-amber-500/5 border-y border-amber-500/20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl md:text-4xl font-black text-amber-500">15,000+</p>
            <p className="text-sm text-gray-400 uppercase tracking-widest">Ganadores Totales</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-black text-amber-500">89</p>
            <p className="text-sm text-gray-400 uppercase tracking-widest">Vehículos Entregados</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-black text-amber-500">12</p>
            <p className="text-sm text-gray-400 uppercase tracking-widest">Casas y Fincas</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-black text-amber-500">$2.5M+</p>
            <p className="text-sm text-gray-400 uppercase tracking-widest">En Premios</p>
          </div>
        </div>
      </section>

      {/* Featured Winners */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-black uppercase text-white mb-8 flex items-center gap-3">
          <Star className="text-amber-500" />
          Ganadores Destacados
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {ganadoresDestacados.map((ganador) => (
            <div 
              key={ganador.id}
              className="bg-linear-to-br from-amber-500/10 to-amber-600/5 border border-amber-500/30 rounded-2xl overflow-hidden group"
            >
              <div className="h-48 bg-gray-800 relative flex items-center justify-center overflow-hidden">
                {ganador.fotoUrl ? (
                  <img src={ganador.fotoUrl} alt={ganador.nombre} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center text-3xl font-black text-gray-500">
                    {ganador.nombre.charAt(0)}
                  </div>
                )}
                <button 
                  onClick={() => ganador.fotoUrl && setSelectedImage(ganador.fotoUrl)}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-10"
                >
                  <div className="w-16 h-16 bg-amber-500/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                    {ganador.fotoUrl ? (
                        <Maximize2 className="w-6 h-6 text-black" />
                    ) : (
                        <Play className="w-6 h-6 text-black ml-1" fill="currentColor" />
                    )}
                  </div>
                </button>
              </div>
              
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{ganador.nombre}</h3>
                  <p className="text-sm text-gray-400 flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {ganador.ciudad}
                  </p>
                </div>
                
                <div className="p-4 bg-black/30 rounded-lg">
                  <p className="text-amber-500 font-bold text-lg">{ganador.premio}</p>
                  <p className="text-xs text-gray-500">{ganador.sorteo}</p>
                </div>
                
                <blockquote className="text-gray-400 text-sm italic">
                  <Quote className="w-4 h-4 text-amber-500/50 inline-block mr-1" />
                  {ganador.testimonio.substring(0, 120)}...
                </blockquote>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* All Winners */}
      <section className="py-16 px-6 bg-[#0a0a0c]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-black uppercase text-white mb-8">Todos los Ganadores</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ganadoresPaginados.map((ganador) => (
              <div 
                key={ganador.id}
                className="p-6 bg-white/2 border border-white/5 rounded-xl hover:border-amber-500/30 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-lg font-bold text-gray-400 shrink-0 overflow-hidden">
                    {ganador.fotoUrl ? (
                        <img src={ganador.fotoUrl} alt={ganador.nombre} className="w-full h-full object-cover" />
                    ) : (
                        ganador.nombre.charAt(0)
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white truncate">{ganador.nombre}</h3>
                    <p className="text-sm text-gray-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {ganador.ciudad}
                    </p>
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-amber-500/10 rounded-lg">
                  <p className="text-amber-500 font-bold">{ganador.premio}</p>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-xs text-gray-500">{ganador.sorteo}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(ganador.fecha).toLocaleDateString('es-VE', { month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                </div>
                
                <p className="mt-4 text-gray-400 text-sm italic line-clamp-2">
                  "{ganador.testimonio}"
                </p>
              </div>
            ))}
          </div>
          
          {/* Pagination */}
          {totalPaginas > 1 && (
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={() => setPaginaActual(p => Math.max(1, p - 1))}
                disabled={paginaActual === 1}
                className="p-2 bg-white/5 border border-white/10 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <span className="text-gray-400">
                Página {paginaActual} de {totalPaginas}
              </span>
              
              <button
                onClick={() => setPaginaActual(p => Math.min(totalPaginas, p + 1))}
                disabled={paginaActual === totalPaginas}
                className="p-2 bg-white/5 border border-white/10 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase italic text-white mb-6">
            ¿Quieres ser el próximo <span className="text-amber-500">ganador</span>?
          </h2>
          <p className="text-gray-400 mb-8">
            Tu historia podría estar aquí. Participa en nuestros sorteos y cumple tus sueños.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/sorteos" 
              className="px-10 py-4 bg-amber-500 text-black font-black uppercase tracking-widest text-sm hover:bg-amber-400 transition-colors rounded"
            >
              Ver Sorteos Activos
            </Link>
            <Link 
              to="/resultados" 
              className="px-10 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/5 transition-colors rounded"
            >
              Ver Resultados Oficiales
            </Link>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md animate-in fade-in duration-200"
            onClick={() => setSelectedImage(null)}
        >
            <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 text-white/70 hover:text-white hover:bg-white/10 transition-colors p-2 rounded-full"
            >
                <X size={32} />
            </button>
            <img 
                src={selectedImage} 
                alt="Ganador ampliado" 
                className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()} 
            />
        </div>
      )}

      <Footer />
    </div>
  )
}
