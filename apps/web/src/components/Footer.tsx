import { Link } from '@tanstack/react-router'
import { 
  Facebook, 
  Instagram, 
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Clock
} from 'lucide-react'

export function Footer() {
  // Using constant to avoid hydration mismatch (server/client Date difference)
  const currentYear = 2025
  
  const enlaces = {
    navegacion: [
      { nombre: 'Inicio', href: '/' },
      { nombre: 'Sorteos', href: '/sorteos' },
      { nombre: 'Resultados', href: '/resultados' },
      { nombre: 'Ganadores', href: '/ganadores' },
      { nombre: 'Nosotros', href: '/nosotros' },
      { nombre: 'Contacto', href: '/contacto' },
    ],
    cuenta: [
      { nombre: 'Iniciar Sesión', href: '/login' },
      { nombre: 'Registrarme', href: '/registro' },
      { nombre: 'Mis Tickets', href: '/mis-tickets' },
      { nombre: 'Mi Perfil', href: '/perfil' },
    ],
    legal: [
      { nombre: 'Términos y Condiciones', href: '/terminos' },
      { nombre: 'Política de Privacidad', href: '/privacidad' },
      { nombre: 'Juego Responsable', href: '/juego-responsable' },
    ],
    soporte: [
      { nombre: 'Centro de Ayuda', href: '/ayuda' },
      { nombre: 'Preguntas Frecuentes', href: '/ayuda' },
      { nombre: 'Contacto', href: '/contacto' },
    ]
  }

  const redesSociales = [
    { nombre: 'Facebook', icono: <Facebook className="w-5 h-5" />, href: 'https://facebook.com/rifaslafavorita' },
    { nombre: 'Instagram', icono: <Instagram className="w-5 h-5" />, href: 'https://instagram.com/rifaslafavorita' },
    { nombre: 'WhatsApp', icono: <MessageCircle className="w-5 h-5" />, href: 'https://wa.me/584165424374' },
  ]

  return (
    <footer className="bg-black border-t border-white/5">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-2xl font-black text-white italic uppercase">
              Rifas La Favorita
            </h4>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              La empresa de sorteos líder en Barinas. Llevando alegría, confianza y premios reales a nuestra comunidad desde hace más de 10 años.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3 text-gray-400">
                <Phone className="w-4 h-4 mt-1 shrink-0" />
                <div className="space-y-1">
                    <a href="https://wa.me/584262750225" target="_blank" rel="noopener noreferrer" className="block text-white font-medium hover:text-amber-500 transition-colors" data-track="contact_whatsapp_1">
                      +58 426-2750225
                    </a>
                    <a href="https://wa.me/584165424374" target="_blank" rel="noopener noreferrer" className="block text-white font-medium hover:text-amber-500 transition-colors" data-track="contact_whatsapp_2">
                      +58 416-5424374
                      <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest ml-2">Atención Inmediata</span>
                    </a>
                    <a href="https://wa.me/584167452305" target="_blank" rel="noopener noreferrer" className="block text-white font-medium hover:text-amber-500 transition-colors" data-track="contact_whatsapp_3">
                      +58 416-7452305
                    </a>
                </div>
              </div>
              <a 
                href="mailto:contacto@lafavoritarifas.com" 
                className="flex items-center gap-3 text-gray-400 hover:text-amber-500 transition-colors"
                data-track="contact_email"
                data-location="footer_contact_list"
              >
                <Mail className="w-4 h-4" />
                <span>contacto@lafavoritarifas.com</span>
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>Socopó, Estado Barinas, Venezuela</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Clock className="w-4 h-4" />
                <span>Lun - Sáb: 8:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h5 className="font-bold text-white uppercase tracking-widest mb-6 text-sm">
              Navegación
            </h5>
            <ul className="space-y-3">
              {enlaces.navegacion.map((enlace) => (
                <li key={enlace.nombre}>
                  <Link 
                    to={enlace.href} 
                    className="text-gray-400 hover:text-amber-500 transition-colors text-sm"
                  >
                    {enlace.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h5 className="font-bold text-white uppercase tracking-widest mb-6 text-sm">
              Mi Cuenta
            </h5>
            <ul className="space-y-3">
              {enlaces.cuenta.map((enlace) => (
                <li key={enlace.nombre}>
                  <Link 
                    to={enlace.href} 
                    className="text-gray-400 hover:text-amber-500 transition-colors text-sm"
                  >
                    {enlace.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h5 className="font-bold text-white uppercase tracking-widest mb-6 text-sm">
              Soporte
            </h5>
            <ul className="space-y-3">
              {enlaces.soporte.map((enlace) => (
                <li key={enlace.nombre}>
                  <Link 
                    to={enlace.href} 
                    className="text-gray-400 hover:text-amber-500 transition-colors text-sm"
                  >
                    {enlace.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h5 className="font-bold text-white uppercase tracking-widest mb-6 text-sm">
              Legal
            </h5>
            <ul className="space-y-3">
              {enlaces.legal.map((enlace) => (
                <li key={enlace.nombre}>
                  <Link 
                    to={enlace.href} 
                    className="text-gray-400 hover:text-amber-500 transition-colors text-sm"
                  >
                    {enlace.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Copyright */}
            <p className="text-gray-400 text-xs uppercase tracking-widest text-center md:text-left">
              © {currentYear} Rifas La Favorita. Todos los derechos reservados.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {redesSociales.map((red) => (
                <a
                  key={red.nombre}
                  href={red.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={red.nombre}
                  className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-amber-500 hover:border-amber-500/50 transition-all"
                >
                  {red.icono}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Responsible Gaming Notice */}
      <div className="bg-amber-500/5 border-t border-amber-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <p className="text-center text-xs text-gray-400">
            🎮 Juega con responsabilidad. Los sorteos son para mayores de 18 años. 
            <Link to="/juego-responsable" className="text-amber-500 hover:underline ml-1">
              Más información sobre juego responsable
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
