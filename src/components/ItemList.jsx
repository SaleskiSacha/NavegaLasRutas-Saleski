import ItemCard from './ItemCard.jsx';

// ItemList es un componente de presentación que recibe un array de ítems
// y los mapea a tarjetas. Si el array está vacío, el contenedor padre
// debe manejar el estado alternativo (cargando, error etc)
export default function ItemList({ items = [] }) {
  return (
    <div className="container">
      <section className="grid">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </section>
    </div>
  );
}