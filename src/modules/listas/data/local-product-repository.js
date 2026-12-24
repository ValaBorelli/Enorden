const STORAGE_KEY = 'enorden_products';

export function createLocalProductRepository(storage = globalThis.localStorage) {
  return {
    getAll() {
      return JSON.parse(storage.getItem(STORAGE_KEY) || '[]');
    },
    saveAll(products) {
      storage.setItem(STORAGE_KEY, JSON.stringify(products));
    },
  };
}
