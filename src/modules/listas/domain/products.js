export const PRODUCT_SECTIONS = Object.freeze([
  'Despensa',
  'Congelados',
  'Frutas',
  'Verduras',
  'Limpieza',
  'Cocina',
  'Baño',
  'Personales',
  'Extras',
  'Listo',
]);

export function createProduct(name, section, id = Date.now()) {
  return { id, name, section, bought: false };
}

export function toggleProduct(products, id) {
  const product = products.find((item) => item.id === id);
  if (product) product.bought = !product.bought;
  return products;
}

export function deleteProduct(products, id) {
  return products.filter((item) => item.id !== id);
}

export function getPendingCount(products) {
  return products.filter((product) => !product.bought).length;
}
