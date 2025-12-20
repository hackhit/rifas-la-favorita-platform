import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/checkout/success')({
  component: () => (
    <section className="max-w-2xl mx-auto p-6 bg-[#0a0a0c] rounded-2xl text-white mt-10 shadow-xl border border-green-900/50">
      <h2 className="text-3xl font-bold mb-4 text-green-400">¡Pago completado!</h2>
      <p className="text-gray-300">Gracias por tu compra. Tu ticket está disponible en <a href="/mis-tickets" className="underline text-amber-500 hover:text-amber-400">Mis Tickets</a>.</p>
    </section>
  ),
});
