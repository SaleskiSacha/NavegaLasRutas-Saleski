import { useState } from 'react';

// ItemCount es un contador reutilizable para elegir la cantidad de un producto.
// Recibe 'stock' para limitar el valor máximo y 'initial' como valor inicial.
// El callback 'onAdd' se ejecuta cuando el usuario presiona el botón "Agregar".
export default function ItemCount({ stock = 0, initial = 1, onAdd }) {
  const [count, setCount] = useState(initial);

  // Incrementa el contador hasta el máximo de stock
  const inc = () => setCount((c) => (c < stock ? c + 1 : c));
  // Decrementa el contador hasta 1 (no permitimos 0)
  const dec = () => setCount((c) => (c > 1 ? c - 1 : c));

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <button className="btn" onClick={dec} disabled={count <= 1}>
        -
      </button>
      <span>{count}</span>
      <button className="btn" onClick={inc} disabled={count >= stock}>
        +
      </button>
      <button
        className="btn primary"
        onClick={() => onAdd?.(count)}
        disabled={stock === 0}
      >
        Agregar
      </button>
    </div>
  );
}