'use client';

import { HelpCircle } from 'lucide-react';
import { Scrollbar } from '@/components/scrollbar';

export default function FAQSection() {
  const faqs = [
    {
      question: '¿Cómo puedo comprar un ticket?',
      answer: 'Puedes comprar tu ticket directamente en nuestra página web, a través de nuestros vendedores autorizados en todo el estado Barinas, o contactándonos por WhatsApp. Aceptamos Pago Móvil, Zelle y Transferencias.',
    },
    {
      question: '¿Qué garantía tengo de que me pagarán mi premio?',
      answer: 'Rifas La Favorita cuenta con años de trayectoria intachable. Todos nuestros sorteos son públicos y verificables. Puedes consultar nuestra sección de ganadores para ver testimonios reales.',
    },
    {
      question: '¿Dónde están ubicados?',
      answer: 'Nuestra sede principal se encuentra en Socopó, Estado Barinas. Sin embargo, tenemos presencia y distribución de tickets en todo el territorio nacional.',
    },
    {
      question: '¿Cuándo se realizan los sorteos?',
      answer: 'Los sorteos se realizan en las fechas anunciadas en cada ticket y publicación. Generalmente jugamos con las loterías oficiales nacionales para mayor transparencia (Triple Táchira, Zulia, etc).',
    },
    {
      question: '¿Puedo comprar tickets desde el extranjero?',
      answer: 'Sí, aceptamos pagos internacionales a través de Zelle, PayPal y criptomonedas. Contáctanos por WhatsApp para coordinar tu compra.',
    },
    {
      question: '¿Cómo sé si gané?',
      answer: 'Publicamos los resultados en nuestras redes sociales y te contactamos directamente si eres ganador. También puedes verificar tu número en nuestra página web.',
    },
    {
      question: '¿Cuánto tiempo tengo para reclamar mi premio?',
      answer: 'Tienes hasta 30 días después del sorteo para reclamar tu premio. Te recomendamos hacerlo lo antes posible.',
    },
    {
      question: '¿Hacen envíos de premios?',
      answer: 'Sí, coordinamos el envío de premios a cualquier parte del país. Los gastos de envío corren por cuenta del ganador en algunos casos.',
    },
  ];

  return (
    <section className="py-24 px-6 bg-[#050505] relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-4 relative">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[32px_32px] mask-[radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-gray-700 bg-gray-800/50 text-gray-400 text-xs font-bold tracking-widest uppercase relative z-10">
            <HelpCircle size={14} />
            <span>Dudas Frecuentes</span>
          </div>
          <h2 className="text-4xl font-black uppercase italic text-white relative z-10">
            Preguntas <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-200 to-gray-500">Comunes</span>
          </h2>
        </div>

        {/* Scrollable FAQ Container */}
        <div className="relative bg-[#0a0a0c] rounded-2xl border border-white/5 p-2">
          <Scrollbar
            variant="sidebar"
            autoHide={false}
            style={{ height: 450 }}
          >
            <div className="space-y-4 pr-4 p-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-white/5 rounded-lg bg-white/2 overflow-hidden hover:border-amber-500/20 transition-colors">
                  <details className="group p-6 cursor-pointer">
                    <summary className="flex items-center justify-between font-bold text-white text-lg list-none transition-colors group-hover:text-amber-500">
                      <span className="flex items-center gap-3">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500/10 text-amber-500 text-sm font-bold">
                          {index + 1}
                        </span>
                        {faq.question}
                      </span>
                      <span className="transform group-open:rotate-180 transition-transform duration-300 flex-shrink-0 ml-4">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </summary>
                    <p className="mt-4 text-gray-400 leading-relaxed font-light pl-11">
                      {faq.answer}
                    </p>
                  </details>
                </div>
              ))}
            </div>
          </Scrollbar>
        </div>

        <p className="text-center text-gray-400 text-sm mt-8">
          ¿No encuentras tu pregunta? <a href="#contacto" className="text-amber-500 hover:underline">Contáctanos</a>
        </p>
      </div>
    </section>
  );
}
