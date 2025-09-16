import { Link } from 'react-router-dom';

// ItemCard muestra la información básica de un producto y un enlace al detalle.
export default function ItemCard({ item }) {
  // Si por alguna razón no tenemos un item válido, no renderizamos nada.
  if (!item) return null;

  // Formateamos el precio en pesos argentinos con separadores de miles.
  const price = Number(item.price ?? 0);
  return (
    <article className="card">
      {/* Imagen del producto */}
      <img src={item.image} alt={item.title} />
      <div className="card-body">
        {/* Título del producto */}
        <h3 className="card-title">{item.title}</h3>
        {/* Precio con unidad */}
        <p className="card-price">
          $ {price.toLocaleString('es-AR')}{' '}
          <span className="card-meta">/ {item.unit}</span>
        </p>
        {/* Stock disponible */}
        <p className="card-meta">Stock: {item.stock}</p>
        {/* Enlace al detalle del producto */}
        <Link className="btn" to={`/item/${item.id}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  );
}