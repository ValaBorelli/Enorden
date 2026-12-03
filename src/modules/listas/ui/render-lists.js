import { PRODUCT_SECTIONS } from '../domain/products.js';

export function renderLists({ products, screen, escapeHTML }) {
  screen.innerHTML = `<div class="page-heading"><h1>Listas</h1><p>Tu lista de compras.</p></div>
  ${PRODUCT_SECTIONS.map((section) => `<div class="card list-section"><h3>${section}</h3>
  ${products.filter((product) => product.section === section).map((product) => `<div class="task-row"><input type="checkbox" ${product.bought ? 'checked' : ''} onchange="toggleProduct(${product.id})"><span class="task-name ${product.bought ? 'done' : ''}">${escapeHTML(product.name)}</span><button class="small-btn" onclick="deleteProduct(${product.id})">×</button></div>`).join('') || '<small class="muted">Sin productos</small>'}</div>`).join('')}<div class="bottom-space"></div>`;
}
