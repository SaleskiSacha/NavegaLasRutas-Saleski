import { PRODUCTS } from '../data/products.js';

// Función auxiliar para simular un retardo de red
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// Devuelve todos los productos después de un retardo
export async function getProducts() {
  await delay(500);
  return PRODUCTS;
}

// Devuelve los productos filtrados por categoría
export async function getProductsByCategory(catId) {
  await delay(500);
  return PRODUCTS.filter((p) => p.category === catId);
}

// Devuelve un producto específico por id lanza un error si no se encuentra
export async function getProductById(id) {
  await delay(500);
  const item = PRODUCTS.find((p) => p.id === id);
  if (!item) throw new Error('Producto no encontrado');
  return item;
}



