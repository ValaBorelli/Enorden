import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createProduct,
  deleteProduct,
  getPendingCount,
  PRODUCT_SECTIONS,
  toggleProduct,
} from '../domain/products.js';

test('conserva las secciones y su orden', () => {
  assert.deepEqual(PRODUCT_SECTIONS, [
    'Despensa', 'Congelados', 'Frutas', 'Verduras', 'Limpieza',
    'Cocina', 'Baño', 'Personales', 'Extras', 'Listo',
  ]);
});

test('crea productos con el formato existente', () => {
  assert.deepEqual(createProduct('Leche', 'Despensa', 123), {
    id: 123, name: 'Leche', section: 'Despensa', bought: false,
  });
});

test('marca y desmarca productos conservando el identificador estricto', () => {
  const products = [createProduct('Leche', 'Despensa', 123)];
  toggleProduct(products, 123);
  assert.equal(products[0].bought, true);
  toggleProduct(products, '123');
  assert.equal(products[0].bought, true);
  toggleProduct(products, 123);
  assert.equal(products[0].bought, false);
});

test('elimina productos por identificador y cuenta solo los pendientes', () => {
  const products = [
    createProduct('Leche', 'Despensa', 1),
    { ...createProduct('Pan', 'Despensa', 2), bought: true },
  ];
  assert.equal(getPendingCount(products), 1);
  assert.deepEqual(deleteProduct(products, 1), [products[1]]);
});

import { createListasModule } from '../index.js';

test('integra lectura, operaciones y persistencia con la clave existente', () => {
  const values = new Map([
    ['enorden_products', JSON.stringify([
      { id: 10, name: 'Leche', section: 'Despensa', bought: false },
    ])],
  ]);
  const storage = {
    getItem(key) {
      return values.get(key) ?? null;
    },
    setItem(key, value) {
      values.set(key, value);
    },
  };

  const listas = createListasModule({
    getAll() {
      return JSON.parse(storage.getItem('enorden_products') || '[]');
    },
    saveAll(products) {
      storage.setItem('enorden_products', JSON.stringify(products));
    },
  });

  assert.equal(listas.getPendingCount(), 1);
  listas.addProduct('Pan', 'Despensa');
  listas.toggleProduct(10);
  listas.persist();

  const saved = JSON.parse(storage.getItem('enorden_products'));
  assert.equal(saved.length, 2);
  assert.equal(saved[0].bought, true);
  assert.equal(saved[1].name, 'Pan');
  assert.equal(saved[1].bought, false);
  assert.equal(listas.getPendingCount(), 1);
});
