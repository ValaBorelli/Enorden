import { createLocalProductRepository } from './data/local-product-repository.js';
import { createProductUseCases } from './application/product-use-cases.js';
import { renderLists } from './ui/render-lists.js';

export function createListasModule(repository = createLocalProductRepository()) {
  const products = createProductUseCases(repository);

  return {
    render(screen, escapeHTML) {
      renderLists({
        products: products.getAll(),
        screen,
        escapeHTML,
      });
    },
    addProduct(name, section) {
      products.addProduct(name, section);
    },
    toggleProduct(id) {
      products.toggleProduct(id);
    },
    deleteProduct(id) {
      products.deleteProduct(id);
    },
    getPendingCount() {
      return products.getPendingCount();
    },
    persist() {
      products.persist();
    },
  };
}
