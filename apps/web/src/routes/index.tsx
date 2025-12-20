import { createFileRoute } from '@tanstack/react-router'
import {
  ShieldCheck,
  Award,
  HeartHandshake,
  MapPin,
  Ticket,
} from 'lucide-react'
import InstagramFeed from '../components/InstagramFeed'
import WinnersSection from '../components/WinnersSection'
import FAQSection from '../components/FAQSection'

import Footer from '../components/Footer'
import CountdownTimer from '../components/CountdownTimer'
import { TicketPackages } from '../components/TicketPackages'
import { PrizesShowcase } from '../components/PrizesShowcase'
import { PaymentArsenal } from '../components/PaymentArsenal'

export const Route = createFileRoute('/')({
  component: RouteComponent,
  head: () => ({
    links: [
      {
        rel: 'canonical',
        href: 'https://www.lafavoritarifas.com',
      },
    ],
  }),
})

function RouteComponent() {
  const features = [
    {
      icon: <Award className="w-12 h-12 text-amber-400" />,
      title: 'Años de Experiencia',
      description:
        'Una trayectoria impecable llevando felicidad a los hogares de Barinas. Nuestra reputación es nuestro mayor tesoro.',
    },
    {
      icon: <ShieldCheck className="w-12 h-12 text-amber-400" />,
      title: 'Garantía de Pago',
      description:
        'Respaldo total en cada sorteo. Somos sinónimo de seriedad, transparencia y compromiso con nuestros ganadores.',
    },
    {
      icon: <HeartHandshake className="w-12 h-12 text-amber-400" />,
      title: 'Seriedad Absoluta',
      description:
        'Un equipo de profesionales dedicados a brindarte la mejor experiencia con la confianza que te mereces.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-amber-500/30 font-inter overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1a1a1f_0%,#000000_100%)]"></div>
        {/* Animated background elements could go here */}
        
        <div className="relative z-10 max-w-6xl mx-auto space-y-10">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-amber-500/30 bg-amber-500/5 backdrop-blur-md">
            <Ticket className="w-4 h-4 text-amber-500 animate-pulse" />
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-amber-400">
              Sorteos para toda Venezuela y el Mundo
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none text-white uppercase italic drop-shadow-2xl">
            Rifas <br />
            <span className="text-transparent bg-clip-text bg-linear-to-b from-amber-300 via-amber-500 to-amber-700">
              La Favorita
            </span>
          </h1>
          
          <p className="text-xl md:text-3xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            Repartiendo alegría y cumpliendo sueños con la seriedad que nos caracteriza.
          </p>

          <div className="w-full max-w-6xl mx-auto mt-12 mb-8 transform hover:scale-[1.01] transition-transform duration-500">
            <CountdownTimer />
          </div>
          
          <div className="pt-10 flex flex-col sm:flex-row items-center justify-center gap-8">
            {/* Button always rendered to avoid hydration mismatch */}
            <button
              onClick={() => {
                const phones = ['584262750225', '584165424374', '584167452305'];
                const randomPhone = phones[Math.floor(Math.random() * phones.length)];
                const message = encodeURIComponent('quiero mi tickets con mi oferta respectiva y las formas de pago');
                window.open(`https://wa.me/${randomPhone}?text=${message}`, '_blank');
              }}
              className="group relative px-14 py-6 bg-linear-to-r from-amber-500 to-amber-600 text-black font-black uppercase tracking-widest text-sm rounded-none overflow-hidden hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_-10px_rgba(245,158,11,0.5)] cursor-pointer"
            >
              <span className="relative z-10">Comprar Ticket</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
            </button>
            <a 
              href="#ganadores" 
              className="px-14 py-6 border border-white/20 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/5 hover:border-amber-500/50 transition-all flex items-center justify-center"
            >
              Ver Ganadores
            </a>
          </div>
        </div>
      </section>

      {/* Prizes Showcase */}
      <PrizesShowcase />

      {/* Pricing / Packages Section */}
      <TicketPackages />
      
      {/* Payment Arsenal */}
      <PaymentArsenal />

      {/* Values Section */}
      <section className="py-32 px-6 bg-[#0a0a0c]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-10 bg-white/2 border border-white/5 hover:border-amber-500/30 hover:bg-white/4 transition-all duration-500 rounded-lg relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Ticket size={100} />
                </div>
                <div className="mb-8 transform group-hover:scale-110 transition-transform duration-500 relative z-10">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tight italic text-white group-hover:text-amber-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed font-light text-lg">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Winners Section */}
      <WinnersSection />

      {/* Social / Instagram Section */}
      <section className="py-20 bg-black relative border-y border-white/5">
        <InstagramFeed />
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Location / Map Section */}
      <section className="py-32 px-6 bg-[#0a0a0c]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 text-amber-500 mb-2">
              <MapPin size={28} />
              <span className="text-sm font-bold tracking-[0.2em] uppercase">Ubicación Estratégica</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black uppercase italic leading-tight text-white">
              El Corazón de <br/>
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-blue-600">
                Socopó
              </span>
            </h2>
            <p className="text-xl text-gray-400 font-light leading-relaxed">
              Nos encontramos ubicados en el centro de Socopó, Estado Barinas. Siempre cerca de ti para brindarte la mejor atención y transparencia.
            </p>
            <div className="p-6 border-l-4 border-amber-500 bg-white/5">
              <p className="text-lg text-white font-medium">Socopó, Estado Barinas, Venezuela</p>
              <p className="text-gray-400 mt-2">Horario de Atención: Lunes a Sábado, 8:00 AM - 6:00 PM</p>
            </div>
          </div>
          <div className="h-[500px] w-full bg-slate-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-900/10 grayscale hover:grayscale-0 transition-all duration-700">
             {/* Google Maps Embed for Socopó, Barinas */}
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15783.585785055042!2d-70.84279024999999!3d8.2166667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e7cae8e7c10b7f5%3A0x7c7c0c1c1c1c1c1c!2sSocopo%2C%20Barinas%2C%20Venezuela!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
               title="Mapa de Socopó"
             ></iframe>
          </div>
        </div>
      </section>

      {/* Contact Section removed as per user request */}
      {/* <ContactSection /> */}

      {/* Footer */}
      <Footer />
    </div>
  )
}

