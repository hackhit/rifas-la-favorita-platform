import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import {
  Award,
  Home,
  Menu,
  Phone,
  Ticket,
  Users,
  X,
} from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { to: '/', label: 'Inicio', icon: <Home size={20} /> },
    { to: '/nosotros', label: 'Nosotros', icon: <Users size={20} /> },
    { to: '/sorteos', label: 'Sorteos', icon: <Ticket size={20} /> },
    { to: '/resultados', label: 'Resultados', icon: <Award size={20} /> },
    { to: '/contacto', label: 'Contacto', icon: <Phone size={20} /> },
  ]

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
            
            {/* Logo area */}
            <div className="flex items-center gap-3">
                <button
                onClick={() => setIsOpen(true)}
                className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors lg:hidden text-white"
                aria-label="Open menu"
                >
                <Menu size={24} />
                </button>
                <Link to="/" className="flex items-center gap-2 group">
                    <img 
                        src="/logo-new.jpg" 
                        alt="Rifas La Favorita" 
                        className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                </Link>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
                {navLinks.map((link, idx) => (
                    <Link
                        key={idx}
                        to={link.to}
                        onClick={() => {
                            if (link.label === 'Inicio') {
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }
                        }}
                        className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors relative group py-2"
                        activeProps={{
                            className: 'text-white'
                        }}
                    >
                        {link.label}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full" />
                    </Link>
                ))}
                
                <button 
                    onClick={() => {
                        const phones = ['584262750225', '584165424374', '584167452305'];
                        const randomPhone = phones[Math.floor(Math.random() * phones.length)];
                        const message = encodeURIComponent('quiero mi tickets con mi oferta respectiva y las formas de pago');
                        window.open(`https://wa.me/${randomPhone}?text=${message}`, '_blank');
                    }}
                    className="px-6 py-2 bg-white text-black font-bold uppercase text-xs tracking-widest hover:bg-amber-400 transition-colors"
                >
                    Comprar Ticket
                </button>
            </nav>

        </div>
      </header>
      
      {/* Spacer for fixed header */}
      <div className="h-20" />

      {/* Mobile Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 w-[80vw] max-w-sm bg-[#0a0a0c] text-white shadow-2xl z-60 transform transition-transform duration-500 ease-out border-r border-white/10 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/50">
          <span className="text-xl font-black italic uppercase text-amber-500">Menú</span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="p-6 flex flex-col gap-2">
           {navLinks.map((link, idx) => (
             <Link
                key={idx}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-all group"
                activeProps={{
                    className: 'bg-amber-500/10 text-amber-500'
                }}
             >
                <div className="text-gray-400 group-hover:text-amber-500 transition-colors">
                    {link.icon}
                </div>
                <span className="font-bold uppercase tracking-wider text-sm">{link.label}</span>
             </Link>
           ))}
           
           <div className="mt-8 p-6 bg-linear-to-br from-amber-500/10 to-transparent rounded-2xl border border-amber-500/20">
              <h4 className="font-bold text-amber-500 mb-2">¿Necesitas ayuda?</h4>
              <p className="text-gray-400 text-sm mb-4">Contáctanos directamente por WhatsApp para soporte inmediato.</p>
              <a 
                  href="https://wa.me/584165424374"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-amber-500 text-black font-bold uppercase text-xs tracking-widest rounded hover:bg-amber-400 transition-colors block text-center"
                  data-track="contact_whatsapp"
                  data-location="header_mobile_drawer"
              >
                  Chat Soporte
              </a>
           </div>
        </nav>
      </aside>
      
      {/* Overlay */}
      {isOpen && (
        <div 
            className="fixed inset-0 bg-black/80 z-55 backdrop-blur-sm transition-opacity duration-500"
            onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
