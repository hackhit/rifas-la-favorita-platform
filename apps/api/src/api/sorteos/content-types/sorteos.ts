import { schema } from '@strapi/strapi';

export default schema({
  kind: 'collectionType',
  collectionName: 'sorteos',
  info: {
    singularName: 'sorteo',
    pluralName: 'sorteos',
    displayName: 'Sorteo',
    description: 'Rifas y sorteos',
  },
  options: {
    draftAndPublish: true,
  },
  attributes: {
    title: { type: 'string', required: true },
    description: { type: 'text' },
    image: { type: 'media', multiple: false, required: true },
    price: { type: 'float', required: true },
    startDate: { type: 'datetime', required: true },
    endDate: { type: 'datetime', required: true },
    active: { type: 'boolean', default: true },
    tickets: { type: 'relation', relation: 'oneToMany', target: 'api::ticket.ticket' },
  },
});
