'use client';

import { AlertCircle, CheckCircle, Loader2, Mail, MapPin, Phone, Send, Clock, MessageCircle } from 'lucide-react';
import { useForm } from '@tanstack/react-form';
import { useState } from 'react';
import { Scrollbar } from '@/components/scrollbar';

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const form = useForm({
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      message: '',
    },
    onSubmit: async ({ value }) => {
      try {
        console.log('Form submitted with values:', value);
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus('idle'), 5000);
      } catch (err) {
        console.error(err);
        setStatus('error');
      }
    },
  });

  const contactInfo = [
    {
      icon: <MapPin size={24} />,
      title: 'Sede Principal',
      content: 'Calle Principal de Socopó, Estado Barinas.',
      subtitle: 'Frente a la Plaza Bolívar.',
    },
    {
      icon: <Phone size={24} />,
      title: 'WhatsApp & Llamadas',
      content: (
        <div className="flex flex-col gap-1">
            <a href="https://wa.me/584262750225" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">+58 426-2750225</a>
            <a href="https://wa.me/584165424374" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">+58 416-5424374</a>
            <a href="https://wa.me/584167452305" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">+58 416-7452305</a>
        </div>
      ),
      subtitle: 'Atención inmediata',
    },
    {
      icon: <Mail size={24} />,
      title: 'Correo Electrónico',
      content: 'contacto@lafavoritarifas.com',
      subtitle: 'Respuesta en 24 horas',
    },
    {
      icon: <Clock size={24} />,
      title: 'Horario de Atención',
      content: 'Lunes a Sábado',
      subtitle: '8:00 AM - 6:00 PM',
    },
    {
      icon: <MessageCircle size={24} />,
      title: 'Redes Sociales',
      content: '@rifaslafavorita',
      subtitle: 'Instagram, Facebook, TikTok',
    },
  ];

  return (
    <section id="contacto" className="relative py-24 px-6 bg-[#000000] border-t border-white/5 overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[32px_32px] mask-[radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-16">
        <div className="space-y-8">
          <div>
            <h2 className="text-5xl font-black uppercase italic text-white mb-6">
              Contáctanos
            </h2>
            <p className="text-xl text-gray-400 font-light">
              ¿Tienes dudas? Estamos aquí para ayudarte. Escríbenos o visítanos en nuestra sede principal.
            </p>
          </div>

          {/* Scrollable Contact Info */}
          <div className="relative bg-[#0a0a0c] rounded-2xl border border-white/5 p-2">
            <Scrollbar
              variant="minimal"
              autoHide={true}
              autoHideTimeout={1500}
              style={{ height: 320 }}
            >
              <div className="space-y-4 pr-4 p-2">
                {contactInfo.map((info, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-4 p-5 bg-white/3 border border-white/5 rounded-xl hover:border-amber-500/30 transition-colors group"
                  >
                    <div className="p-3 bg-amber-500/10 rounded-lg text-amber-500 group-hover:bg-amber-500/20 transition-colors">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-bold uppercase tracking-wider mb-1">{info.title}</h4>
                      <p className="text-gray-300 text-sm">
                        {info.content}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">{info.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Scrollbar>
          </div>
        </div>

        <div className="bg-[#0a0a0c] border border-white/10 rounded-2xl p-8 lg:p-12 shadow-2xl">
          {/* Status Messages */}
          {status === 'success' && (
            <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-3 text-green-500 mb-6">
              <CheckCircle size={20} />
              <p>¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.</p>
            </div>
          )}

          {status === 'error' && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3 text-red-500 mb-6">
              <AlertCircle size={20} />
              <p>Hubo un error al enviar el mensaje. Por favor intenta nuevamente.</p>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="space-y-6"
          >
            <div className="grid grid-cols-2 gap-6">
              <form.Field
                name="name"
                children={(field) => (
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Nombre</label>
                    <input
                      type="text"
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                      placeholder="Tu Nombre"
                      required
                    />
                  </div>
                )}
              />
              <form.Field
                name="phone"
                children={(field) => (
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Teléfono</label>
                    <input
                      type="tel"
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                      placeholder="0416 - 542 4374"
                      required
                    />
                  </div>
                )}
              />
            </div>

            <form.Field
              name="email"
              children={(field) => (
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Correo (Opcional)</label>
                  <input
                    type="email"
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="tucorreo@ejemplo.com"
                  />
                </div>
              )}
            />

            <form.Field
              name="message"
              children={(field) => (
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Mensaje</label>
                  <textarea
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors h-32 resize-none"
                    placeholder="¿En qué podemos ayudarte?"
                    required
                  ></textarea>
                </div>
              )}
            />

            <form.Subscribe
              selector={(state) => [state.canSubmit, state.isSubmitting]}
              children={([canSubmit, isSubmitting]) => (
                <button
                  type="submit"
                  disabled={!canSubmit || isSubmitting}
                  className="w-full py-4 bg-linear-to-r from-amber-500 to-amber-600 text-black font-black uppercase tracking-widest rounded-lg hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <span>Enviando...</span>
                      <Loader2 size={18} className="animate-spin" />
                    </>
                  ) : (
                    <>
                      <span>Enviar Mensaje</span>
                      <Send size={18} className="transform group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              )}
            />
            
            <p className="text-xs text-gray-400 text-center uppercase tracking-wider">
              Tus datos están protegidos. No compartimos información con terceros.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
