import { schema } from '@strapi/strapi';

export default schema({
  kind: 'collectionType',
  collectionName: 'tickets',
  info: {
    singularName: 'ticket',
    pluralName: 'tickets',
    displayName: 'Ticket',
    description: 'Ticket de rifa comprado por un usuario',
  },
  options: {
    draftAndPublish: false,
  },
  attributes: {
    code: { type: 'string', required: true, unique: true },
    claimed: { type: 'boolean', default: false },
    user: { type: 'relation', relation: 'manyToOne', target: 'plugin::users-permissions.user' },
    sorteo: { type: 'relation', relation: 'manyToOne', target: 'api::sorteo.sorteo' },
    createdAt: { type: 'datetime' },
  },
});
