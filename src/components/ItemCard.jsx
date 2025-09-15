import { Link } from 'react-router-dom';

// ItemCard muestra la información básica de un producto y un enlace al detalle.
export default function ItemCard({ item }) {
  // Si por alguna razón no tenemos un item válido, no renderizamos nada.
  if (!item) return null;

  // Formateamos el precio en pesos argentinos con separadores de miles.
  const price = Number(item.price ?? 0);
  return (
    <article className="card">
      
      <img src={item.image} alt={item.title} />
      <div className="card-body">
        
        <h3 className="card-title">{item.title}</h3>
        
        <p className="card-price">
          $ {price.toLocaleString('es-AR')}{' '}
          <span className="card-meta">/ {item.unit}</span>
        </p>
        
        <p className="card-meta">Stock: {item.stock}</p>
        
        <Link className="btn" to={`/item/${item.id}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  );
}