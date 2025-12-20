module.exports = {
  async sendTicketEmail(email, code) {
    const sgMail = require('@sendgrid/mail');
    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
    if (!SENDGRID_API_KEY) {
      strapi.log.warn('SENDGRID_API_KEY not set, email not sent');
      return;
    }
    sgMail.setApiKey(SENDGRID_API_KEY);
    const msg = {
      to: email,
      from: 'no-reply@rifaslafavorita.com',
      subject: 'Tu ticket de rifa está listo',
      html: `<p>¡Gracias por participar! Tu código de ticket es <strong>${code}</strong>. Guarda este código para reclamar tu premio.</p>`,
    };
    try {
      await sgMail.send(msg);
      strapi.log.info('Ticket email sent to', email);
    } catch (err) {
      strapi.log.error('Error sending ticket email', err);
    }
  },
};
