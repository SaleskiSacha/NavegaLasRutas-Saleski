
// Categorías de productos disponibles en la tienda.
export const CATEGORIES = [
  'Tops-merino', // venta por kilo (mayorista)
  'Lanas x menor',      // madejas de 100 g (por menor)
  'Mantas',        // 
];

// Listado de productos de ejemplo con propiedades básicas.
export const PRODUCTS = [
  {
    id: 'm1',
    title: 'Top Merino 26 micrones — Natural',
    price: 18999, // precio por kg (ARS)
    unit: 'kg',
    category: 'Tops-merino',
    stock: 30,
    image: 'https://imgs.search.brave.com/wx3_P7KNopse7jOq0ZROZNE-sHcjPa_ptzc6iJMWluw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9odHRw/Mi5tbHN0YXRpYy5j/b20vRF9RX05QXzJY/XzY1NDYwOC1NTEE3/ODIwMDY1OTU4M18w/ODIwMjQtRS53ZWJw',
  },
  {
    id: 'm2',
    title: 'Top Merino 19 micras — Crudo',
    price: 22999,
    unit: 'kg',
    category: 'Tops-merino',
    stock: 18,
    image: 'https://imgs.search.brave.com/yG7YJCq6MdmYdmqKG2skuPQEz8bFRGvON6h6PNXxTys/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sYW5h/c3VyLmNvbS5hci93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyNS8w/NC92ZWxsb24temVi/cmEtdmlzb24tY3J1/ZG8tMzAweDMwMC5q/cGc',
  },
  {
    id: 'r1',
    title: 'Madeja Merino DK 100g — Lavanda',
    price: 5499, // precio por madeja de 100 g
    unit: '100g',
    category: 'Tops-merino',
    stock: 40,
    image: 'https://imgs.search.brave.com/Fx_rFopOJwHSh_vOsIyosRAS2oSNXekyc7ZFV60mT9Q/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sYW5h/c3VyLmNvbS5hci93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyNC8w/OC92ZWxsb24tbWVy/aW5vLXplYnJhLTIw/MjUtMzAweDMwMC5q/cGc',
  },
  {
    id: 'r2',
    title: 'Hilado lana - Turqueza',
    price: 5499,
    unit: '100g',
    category: 'Lanas x menor',
    stock: 36,
    image: 'https://imgs.search.brave.com/TdKE8xvkLXppJunrVHuLo2KKGZQfj5WxhZprVrL8GA8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZW50cmVsYW5hcy5j/b20vY2RuL3Nob3Av/cHJvZHVjdHMvbGFu/YXMta3VzaS1rdXNp/LW1lcmluby12ZXJk/ZS1lc21lcmFsZGEt/MS0zNDA2MjMtTEtN/MzQwNjIzXzM2MHgu/cG5nP3Y9MTY3MTA1/MjkzMw',
  },
  {
    id: 'k1',
    title: 'Manta Nórdica XXL',
    price: 7999,
    unit: 'Manta',
    category: 'Mantas',
    stock: 12,
    image: 'https://imgs.search.brave.com/lStLxpBbyesv949I9UoMfrHUDiHcThfWOMiPSQZapDI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9odHRw/Mi5tbHN0YXRpYy5j/b20vRF9OUV9OUF85/ODAwNzAtTUxBNDY5/OTIxODA5NjZfMDgy/MDIxLU8ud2VicA',
  },
];