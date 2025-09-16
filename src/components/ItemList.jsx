import ItemCard from './ItemCard.jsx';

// recibe un array de items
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