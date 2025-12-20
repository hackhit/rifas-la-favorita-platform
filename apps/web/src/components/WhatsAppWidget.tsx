'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, X, Phone, Clock, Send } from 'lucide-react';

interface WhatsAppContact {
  name: string;
  number: string;
  role: string;
  available?: boolean;
}

const CONTACTS: WhatsAppContact[] = [
  { name: 'Ventas', number: '584262750225', role: 'Compra de tickets', available: true },
  { name: 'Soporte', number: '584165424374', role: 'Ayuda y consultas', available: true },
  { name: 'Pagos', number: '584167452305', role: 'Reportar pagos', available: true },
];

const DEFAULT_MESSAGE = '¡Hola! Me interesa participar en el sorteo. 🎉';

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Show widget after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Pulse animation every 30 seconds if not interacted
  useEffect(() => {
    if (hasInteracted) return;

    const interval = setInterval(() => {
      const button = document.getElementById('whatsapp-widget-button');
      if (button) {
        button.classList.add('animate-bounce');
        setTimeout(() => button.classList.remove('animate-bounce'), 1000);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [hasInteracted]);

  const handleOpenChat = (contact: WhatsAppContact) => {
    const message = encodeURIComponent(DEFAULT_MESSAGE);
    window.open(`https://wa.me/${contact.number}?text=${message}`, '_blank');
    setHasInteracted(true);
    setIsOpen(false);
  };

  const toggleWidget = () => {
    setIsOpen(!isOpen);
    setHasInteracted(true);
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Widget Container */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
        
        {/* Chat Panel */}
        {isOpen && (
          <div className="w-[340px] max-w-[calc(100vw-3rem)] bg-[#141416] border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
            {/* Header */}
            <div className="bg-green-600 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">Rifas La Favorita</h3>
                    <p className="text-green-100 text-sm flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
                      En línea ahora
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Welcome Message */}
            <div className="p-4 bg-[#0a0a0c]">
              <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <p className="text-gray-300 text-sm">
                  👋 ¡Hola! ¿En qué podemos ayudarte? Selecciona un departamento para chatear por WhatsApp.
                </p>
              </div>
            </div>

            {/* Contacts List */}
            <div className="p-4 space-y-3">
              {CONTACTS.map((contact) => (
                <button
                  key={contact.number}
                  onClick={() => handleOpenChat(contact)}
                  className="w-full flex items-center gap-4 p-4 bg-white/5 hover:bg-green-600/20 border border-white/5 hover:border-green-500/30 rounded-xl transition-all group"
                >
                  <div className="w-12 h-12 bg-green-600/20 rounded-full flex items-center justify-center group-hover:bg-green-600/30 transition-colors">
                    <Phone className="w-5 h-5 text-green-500" />
                  </div>
                  <div className="flex-1 text-left">
                    <span className="text-white font-bold block">{contact.name}</span>
                    <span className="text-gray-400 text-sm">{contact.role}</span>
                  </div>
                  <Send className="w-5 h-5 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>

            {/* Footer */}
            <div className="px-4 pb-4">
              <div className="flex items-center justify-center gap-2 text-gray-500 text-xs">
                <Clock className="w-3 h-3" />
                <span>Lun - Sáb: 8:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>
        )}

        {/* Main Button */}
        <button
          id="whatsapp-widget-button"
          onClick={toggleWidget}
          className={`
            group relative w-16 h-16 rounded-full shadow-2xl transition-all duration-300
            ${isOpen 
              ? 'bg-gray-700 hover:bg-gray-600 rotate-90' 
              : 'bg-green-600 hover:bg-green-500 hover:scale-110 hover:shadow-green-500/30'
            }
          `}
          aria-label={isOpen ? 'Cerrar chat' : 'Abrir WhatsApp'}
        >
          {/* Pulse ring */}
          {!isOpen && !hasInteracted && (
            <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />
          )}
          
          {/* Icon */}
          <span className="relative flex items-center justify-center w-full h-full">
            {isOpen ? (
              <X className="w-7 h-7 text-white" />
            ) : (
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            )}
          </span>

          {/* Notification badge */}
          {!isOpen && !hasInteracted && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg">
              1
            </span>
          )}
        </button>
      </div>
    </>
  );
}
