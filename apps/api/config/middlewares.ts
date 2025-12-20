export default [
  // Logger & error handling
  'strapi::logger',
  'strapi::errors',
  // Security headers
  'strapi::security',
  // CORS – allow dev and production origins, credentials true
  {
    name: 'strapi::cors',
    config: {
      origin: ['http://localhost:3000', 'https://rifas.la-favorita.com'],
      credentials: true,
    },
  },
  // Rate limiting – 100 requests per 5 minutes per IP
  {
    name: 'strapi::rate-limit',
    config: {
      interval: 300000, // 5 min in ms
      max: 100,
    },
  },
  // Misc middlewares
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
