import ItemCount from './ItemCount.jsx';

// Recibe un objeto 'item' como prop y renderiza un contador para agregar unidades
export default function ItemDetail({ item }) {
  if (!item) return null;
  return (
    <div className="container">
      <section className="detail">
        {/* Imagen grande del producto */}
        <img
          src={item.image}
          alt={item.title}
          style={{ width: '100%', borderRadius: '14px', maxHeight: 420, objectFit: 'cover' }}
        />
        <div>
          {/* Badge para indicar la unidad (kg o 100g) */}
          <span className="badge">Merino {item.unit}</span>
          {/* Título del producto */}
          <h2 style={{ marginTop: 8 }}>{item.title}</h2>
          {/* Precio formateado */}
          <p style={{ fontSize: 22, fontWeight: 800 }}>
            $ {Number(item.price).toLocaleString('es-AR')}
            <small style={{ color: '#6b7280' }}> / {item.unit}</small>
          </p>
          {/* Categoría del producto */}
          <p style={{ color: '#6b7280' }}>Categoría: {item.category}</p>
          {/* Contador para seleccionar la cantidad a agregar al carrito. */}
          <ItemCount
            stock={item.stock}
            initial={1}
            onAdd={(qty) => alert(`Agregado ${qty} al carrito (demo).`)}
          />
          {/* Mensaje de sugerencia para el usuario */}
          <p className="footer-tip">
            La mejor lana de todas!.
          </p>
        </div>
      </section>
    </div>
  );
}