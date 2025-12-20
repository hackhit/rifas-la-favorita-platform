module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/tickets',
      handler: 'ticket.create',
      config: {
        policies: ['global::isAuthenticated'],
      },
    },
    {
      method: 'GET',
      path: '/tickets/:id',
      handler: 'ticket.findOne',
      config: {
        policies: ['global::isAuthenticated'],
      },
    },
  ],
};
