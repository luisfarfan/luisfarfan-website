export const topics = {
  engineering: { es: 'Ingeniería', en: 'Engineering' },
  architecture: { es: 'Arquitectura', en: 'Architecture' },
  ai: { es: 'Inteligencia artificial', en: 'Artificial intelligence' },
  product: { es: 'Producto', en: 'Product' },
  commerce: { es: 'Comercio', en: 'Commerce' },
  'developer-tools': { es: 'Herramientas de desarrollo', en: 'Developer tools' },
} as const;

export type Topic = keyof typeof topics;
