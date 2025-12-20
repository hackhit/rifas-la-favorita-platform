import { schema } from '@strapi/strapi';

export default schema({
  kind: 'collectionType',
  collectionName: 'contact_messages',
  info: {
    singularName: 'contact-message',
    pluralName: 'contact-messages',
    displayName: 'Contact Message',
    description: 'Mensajes enviados desde el formulario de contacto',
  },
  options: {
    draftAndPublish: false,
  },
  attributes: {
    name: { type: 'string', required: true },
    phone: { type: 'string', required: true },
    email: { type: 'email', required: false },
    message: { type: 'text', required: true },
    createdAt: { type: 'datetime' },
  },
});
