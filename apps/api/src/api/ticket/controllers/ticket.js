module.exports = {
  async create(ctx) {
    const { sorteoId } = ctx.request.body;
    const user = ctx.state.user;
    if (!user) {
      return ctx.unauthorized('User not authenticated');
    }
    if (!sorteoId) {
      return ctx.badRequest('sorteoId is required');
    }
    // Generate a unique ticket code (simple UUID-like)
    const code = `T-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    const ticket = await strapi.entityService.create('api::ticket.ticket', {
      data: {
        code,
        claimed: false,
        user: user.id,
        sorteo: sorteoId,
      },
    });
    // Send confirmation email (placeholder – implement with SendGrid later)
    try {
      await strapi.service('api::contact-message.contact-message').sendTicketEmail(user.email, code);
    } catch (e) {
      strapi.log.warn('Failed to send ticket email', e);
    }
    ctx.send({ ticket });
  },

  async findOne(ctx) {
    const { id } = ctx.params;
    const ticket = await strapi.entityService.findOne('api::ticket.ticket', id, {
      populate: ['sorteo', 'user'],
    });
    if (!ticket) return ctx.notFound('Ticket not found');
    ctx.send({ ticket });
  },
};
