import { createFileRoute, Link } from '@tanstack/react-router'
import { Trophy, Calendar, Search, Filter, ChevronRight, Award, Clock, CheckCircle } from 'lucide-react'
import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/resultados')({
  component: ResultadosPage,
  head: () => ({
    meta: [
      {
        title: 'Resultados de Sorteos | Rifas La Favorita',
      },
      {
        name: 'description',
        content: 'Consulta los resultados de todos los sorteos de Rifas La Favorita. Historial completo de ganadores, números premiados y premios entregados.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: 'https://www.lafavoritarifas.com/resultados',
      },
    ],
  }),
})

interface ResultadoSorteo {
  id: string
  nombre: string
  fecha: string
  numeroGanador: string
  ganador: {
    nombre: string
    ciudad: string
  }
  premio: string
  imagenPremio: string
  estado: 'entregado' | 'pendiente' | 'reclamado'
}

function ResultadosPage() {
  const [filtroAno, setFiltroAno] = useState<string>('2025')
  const [busqueda, setBusqueda] = useState<string>('')

  const resultados: ResultadoSorteo[] = [
    {
      id: 'hilux-2025-gustavo',
      nombre: 'Gran Sorteo Monumental 2025',
      fecha: '2025-12-16',
      numeroGanador: '0987',
      ganador: { nombre: 'Gustavo Parra', ciudad: 'Portuguesa' },
      premio: 'Toyota Hilux Kavak 2008',
      imagenPremio: '/winners/winner-hilux-gustavo.png',
      estado: 'entregado'
    }
  ]

  const estadisticas = {
    totalSorteos: '100+',
    premiosEntregados: '100k USD',
    ganadoresFelices: '50+',
    vehiculosEntregados: '15'
  }

  const resultadosFiltrados = resultados.filter(r => 
    r.fecha.startsWith(filtroAno) &&
    (busqueda === '' || 
     r.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
     r.ganador.ciudad.toLowerCase().includes(busqueda.toLowerCase()))
  )

  const getEstadoStyle = (estado: string) => {
    switch (estado) {
      case 'entregado':
        return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'reclamado':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      case 'pendiente':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-20 font-inter">
      <Helmet>
        <link rel="canonical" href="https://www.lafavoritarifas.com/resultados" />
      </Helmet>
      
      {/* Hero Banner */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0c]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-sm font-bold uppercase tracking-widest">
            <Trophy size={16} />
            <span>Historial de Sorteos</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black uppercase italic leading-none">
            Resultados <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">Oficiales</span>
          </h1>
          
          <p className="text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">
            Consulta todos los ganadores y premios entregados. Transparencia total en cada sorteo.
          </p>
        </div>
      </section>

      {/* Mural del Ganador */}
      <section className="py-12 px-6 max-w-7xl mx-auto">
        <div className="bg-linear-to-br from-[#1a1a1f] to-black border border-amber-500/30 rounded-3xl p-8 overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-4 bg-amber-500 text-black font-black uppercase tracking-widest text-xs z-20 rounded-bl-xl">
            Sorteo Monumental 2025
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Winner Photo */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group-hover:scale-[1.01] transition-transform duration-500">
               <img 
                 src="/winners/winner-hilux-gustavo.png" 
                 alt="Gustavo Parra con su Toyota Hilux" 
                 className="w-full h-auto object-cover"
               />
               <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm p-4 text-center">
                 <p className="text-amber-500 font-black text-xl uppercase italic">Gustavo Parra</p>
                 <p className="text-gray-400 text-sm">Portuguesa, Venezuela</p>
               </div>
            </div>

            {/* Ticket & Details */}
            <div className="space-y-8 text-center lg:text-left">
              <div>
                <h2 className="text-3xl md:text-5xl font-black uppercase italic text-white leading-tight mb-2">
                  ¡Felicidades al <br/>
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">Gran Ganador!</span>
                </h2>
                <p className="text-xl text-gray-400">
                   Se lleva a casa una espectacular <span className="text-white font-bold">Toyota Hilux Kavak 2008</span>.
                </p>
              </div>

              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 flex flex-col md:flex-row items-center gap-6 justify-center lg:justify-start">
                  <div className="relative w-48 shadow-lg rotate-[-2deg] hover:rotate-0 transition-transform duration-300">
                     <img 
                       src="/winners/ticket-0987.png" 
                       alt="Ticket Ganador 0987" 
                       className="w-full h-auto rounded-lg border-2 border-white/20"
                     />
                     <div className="absolute -top-3 -right-3 bg-green-500 text-black font-bold px-3 py-1 rounded-full text-xs shadow-lg animate-bounce">
                        PAGADO
                     </div>
                  </div>
                  <div className="text-center md:text-left">
                      <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Número Ganador</p>
                      <p className="text-5xl font-black text-amber-500 tabular-nums tracking-tighter">0987</p>
                      <p className="text-gray-500 text-xs mt-2">Sorteo Verificado</p>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-10 px-6 bg-amber-500/5 border-y border-amber-500/20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-black text-amber-500">{estadisticas.totalSorteos}</p>
            <p className="text-sm text-gray-400 uppercase tracking-widest">Sorteos Realizados</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-black text-amber-500">{estadisticas.premiosEntregados}</p>
            <p className="text-sm text-gray-400 uppercase tracking-widest">En Premios (USD)</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-black text-amber-500">{estadisticas.ganadoresFelices}</p>
            <p className="text-sm text-gray-400 uppercase tracking-widest">Ganadores Felices</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-black text-amber-500">{estadisticas.vehiculosEntregados}</p>
            <p className="text-sm text-gray-400 uppercase tracking-widest">Vehículos Entregados</p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar por nombre o ciudad..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <Filter className="text-gray-500 w-5 h-5" />
            <select
              value={filtroAno}
              onChange={(e) => setFiltroAno(e.target.value)}
              className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-amber-500/50"
            >
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
            </select>
          </div>
        </div>
      </section>

      {/* Results List */}
      <section className="py-8 px-6 max-w-6xl mx-auto">
        <div className="space-y-4">
          {resultadosFiltrados.length > 0 ? (
            resultadosFiltrados.map((resultado) => (
              <div 
                key={resultado.id}
                className="p-6 bg-white/2 border border-white/5 rounded-xl hover:border-amber-500/30 transition-all group"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  {/* Premio Image Placeholder */}
                  <div className="w-full md:w-32 h-24 bg-gray-800 rounded-lg flex items-center justify-center shrink-0">
                    <Award className="w-10 h-10 text-amber-500/50" />
                  </div>
                  
                  {/* Info */}
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                        {resultado.nombre}
                      </h3>
                      <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full border ${getEstadoStyle(resultado.estado)}`}>
                        {resultado.estado}
                      </span>
                    </div>
                    
                    <p className="text-amber-500 font-bold">{resultado.premio}</p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(resultado.fecha).toLocaleDateString('es-VE', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Trophy className="w-4 h-4" />
                        Número ganador: <span className="text-amber-400 font-bold">{resultado.numeroGanador}</span>
                      </span>
                    </div>
                  </div>
                  
                  {/* Winner */}
                  <div className="md:text-right space-y-1">
                    <p className="text-sm text-gray-500 uppercase tracking-widest">Ganador</p>
                    <p className="text-lg font-bold text-white">{resultado.ganador.nombre}</p>
                    <p className="text-sm text-gray-400">{resultado.ganador.ciudad}</p>
                  </div>
                  
                  <ChevronRight className="hidden md:block w-6 h-6 text-gray-600 group-hover:text-amber-500 transition-colors" />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16">
              <Trophy className="w-16 h-16 text-gray-700 mx-auto mb-4" />
              <p className="text-gray-400">No se encontraron resultados para esta búsqueda.</p>
            </div>
          )}
        </div>
      </section>

      {/* How We Draw */}
      <section className="py-16 px-6 bg-[#0a0a0c] border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <CheckCircle className="w-8 h-8 text-green-500" />
            <h2 className="text-3xl font-black uppercase text-white">¿Cómo Determinamos los Ganadores?</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-white/2 border border-white/5 rounded-xl">
              <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-black font-black text-xl mb-4">1</div>
              <h3 className="text-lg font-bold text-white mb-2">Lotería del Zulia 7A</h3>
              <p className="text-gray-400 text-sm">
                Utilizamos los últimos 3 dígitos del premio mayor de la Lotería del Zulia 7A como número ganador.
              </p>
            </div>
            
            <div className="p-6 bg-white/2 border border-white/5 rounded-xl">
              <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-black font-black text-xl mb-4">2</div>
              <h3 className="text-lg font-bold text-white mb-2">Transmisión en Vivo</h3>
              <p className="text-gray-400 text-sm">
                Cada sorteo se transmite en vivo por nuestras redes sociales para total transparencia.
              </p>
            </div>
            
            <div className="p-6 bg-white/2 border border-white/5 rounded-xl">
              <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-black font-black text-xl mb-4">3</div>
              <h3 className="text-lg font-bold text-white mb-2">Verificación Pública</h3>
              <p className="text-gray-400 text-sm">
                Los resultados son verificables en los registros oficiales de la Lotería del Zulia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Draws */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <div className="p-8 bg-linear-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/30 rounded-2xl text-center">
          <Clock className="w-12 h-12 text-amber-500 mx-auto mb-4" />
          <h3 className="text-2xl font-black uppercase text-white mb-2">¿Quieres ser el próximo ganador?</h3>
          <p className="text-gray-400 mb-6">Participa en nuestros sorteos activos y cumple tus sueños.</p>
          <Link 
            to="/sorteos" 
            className="inline-block px-10 py-4 bg-amber-500 text-black font-black uppercase tracking-widest text-sm hover:bg-amber-400 transition-colors rounded"
          >
            Ver Sorteos Activos
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
