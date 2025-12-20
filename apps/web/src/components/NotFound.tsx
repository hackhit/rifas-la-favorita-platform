
import { Link } from '@tanstack/react-router'
import { AlertCircle } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-4">
      <div className="bg-[#0a0a0c] p-8 rounded-2xl border border-white/5 shadow-2xl max-w-md w-full text-center space-y-6">
        <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto text-amber-500">
          <AlertCircle size={40} />
        </div>
        
        <div>
           <h1 className="text-4xl font-black uppercase italic mb-2">404</h1>
           <h2 className="text-xl font-bold">Página no encontrada</h2>
        </div>
        
        <p className="text-gray-400 font-light">
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>
        
        <Link 
            to="/" 
            className="block w-full py-3 bg-amber-500 text-black font-bold uppercase tracking-widest text-sm rounded hover:bg-amber-400 transition-colors"
        >
            Volver al Inicio
        </Link>
      </div>
    </div>
  )
}
