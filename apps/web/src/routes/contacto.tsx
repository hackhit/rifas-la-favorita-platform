
import { createFileRoute } from '@tanstack/react-router'
import ContactSection from '../components/ContactSection'
import Footer from '@/components/Footer'

export const Route = createFileRoute('/contacto')({
  component: ContactPage,
  head: () => ({
    meta: [
      {
        title: 'Contáctanos | Rifas La Favorita - Atención 24/7',
      },
      {
        name: 'description',
        content: 'Ponte en contacto con Rifas La Favorita. Estamos ubicados en Socopó, Barinas. Escríbenos para comprar tickets o resolver tus dudas.',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: 'https://www.lafavoritarifas.com/contacto',
      },
    ],
  }),
})

function ContactPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white pt-20">
      <ContactSection />
      <Footer />
    </div>
  )
}
