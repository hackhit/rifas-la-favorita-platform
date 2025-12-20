module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/billing/checkout',
      handler: 'billing.checkout',
      config: {
        policies: ['global::isAuthenticated'],
      },
    },
    {
      method: 'POST',
      path: '/billing/webhook',
      handler: 'billing.webhook',
      config: {
        policies: [], // Public endpoint for Stripe
        auth: false,
      },
    },
    {
      method: 'POST',
      path: '/billing/portal',
      handler: 'billing.portal',
      config: {
        policies: ['global::isAuthenticated'],
      },
    },
  ],
};
