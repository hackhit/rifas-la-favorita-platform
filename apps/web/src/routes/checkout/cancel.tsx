import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/checkout/cancel')({
  component: () => (
    <section className="max-w-2xl mx-auto p-6 bg-[#0a0a0c] rounded-2xl text-white mt-10 shadow-xl border border-red-900/50">
      <h2 className="text-3xl font-bold mb-4 text-red-400">Pago cancelado</h2>
      <p className="text-gray-300">El proceso de pago fue cancelado. Puedes volver a intentarlo cuando desees.</p>
    </section>
  ),
});
