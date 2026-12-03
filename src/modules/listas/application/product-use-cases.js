import {
  createProduct,
  deleteProduct,
  getPendingCount,
  toggleProduct,
} from '../domain/products.js';

export function createProductUseCases(repository) {
  let products = repository.getAll();

  return {
    getAll: () => products,
    addProduct(name, section) {
      products.push(createProduct(name, section));
    },
    toggleProduct(id) {
      toggleProduct(products, id);
    },
    deleteProduct(id) {
      products = deleteProduct(products, id);
    },
    getPendingCount: () => getPendingCount(products),
    persist: () => repository.saveAll(products),
  };
}
