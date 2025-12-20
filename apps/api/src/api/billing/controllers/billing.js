'use strict';
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY, {
  apiVersion: process.env.STRIPE_API_VERSION,
});
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

module.exports = {
  async checkout(ctx) {
    const { orderId } = ctx.request.body;
    if (!orderId) return ctx.badRequest('orderId required');

    // 1. Get order from Supabase
    const { data: order, error } = await supabase
      .from('orders')
      .select('id, amount_total, currency, user_id')
      .eq('id', orderId)
      .single();

    if (error || !order) return ctx.internalServerError('Order not found');

    // 2. Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: order.currency,
            product_data: { name: `Rifa #${order.id}` },
            unit_amount: order.amount_total,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.VITE_FRONTEND_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.VITE_FRONTEND_URL}/checkout/cancel`,
      metadata: { order_id: order.id, user_id: order.user_id },
    });

    // 3. Register payment in Supabase
    await supabase.from('payments').insert([
      {
        order_id: order.id,
        stripe_checkout_session_id: session.id,
        status: 'pending',
        amount: order.amount_total,
        currency: order.currency,
      },
    ]);

    ctx.send({ checkoutUrl: session.url, sessionId: session.id });
  },

  async webhook(ctx) {
    const sig = ctx.request.headers['stripe-signature'];
    const rawBody = ctx.request.body[Symbol.for('unparsedBody')] || JSON.stringify(ctx.request.body);
    let event;

    try {
      event = stripe.webhooks.constructEvent(
        rawBody,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      ctx.status = 400;
      return ctx.send({ error: `Webhook Error: ${err.message}` });
    }

    // Idempotency check
    const { data: existing } = await supabase
      .from('webhook_events')
      .select('id')
      .eq('event_id', event.id)
      .single();

    if (existing) return ctx.send({ received: true });

    // Store webhook event
    await supabase.from('webhook_events').insert([
      {
        provider: 'stripe',
        event_id: event.id,
        type: event.type,
        payload: event,
        signature_valid: true,
      },
    ]);

    // Handle event types
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      const orderId = session.metadata.order_id;
      
      await supabase
        .from('payments')
        .update({ status: 'succeeded', stripe_payment_intent_id: session.payment_intent })
        .eq('stripe_checkout_session_id', session.id);

      await supabase
        .from('orders')
        .update({ status: 'paid' })
        .eq('id', orderId);
    } else if (event.type === 'payment_intent.payment_failed') {
      const pi = event.data.object;
      await supabase
        .from('payments')
        .update({ status: 'failed' })
        .eq('stripe_payment_intent_id', pi.id);
    }

    // Mark processed
    await supabase
      .from('webhook_events')
      .update({ processed_at: new Date().toISOString() })
      .eq('event_id', event.id);

    ctx.send({ received: true });
  },

  async portal(ctx) {
    const userId = ctx.state.user.id;
    // Get/create Stripe customer... simplified for now
    // In a real app, you'd fetch the stripe_customer_id from your user profile table
    // For MVP, we'll placeholder a valid implementation structure
    
    // To fix: need Supabase profile mapping logic here. 
    // Assuming 'profiles' table has stripe_customer_id.
    
    // Logic placeholder
    ctx.send({ url: `${process.env.VITE_FRONTEND_URL}/account` });
  },
};
