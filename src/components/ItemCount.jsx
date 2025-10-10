import { useState } from "react";

export default function ItemCount({ stock, initial = 1, onAdd }) {
  const [count, setCount] = useState(initial);

  const inc = () => setCount((c) => (c < stock ? c + 1 : c));
  const dec = () => setCount((c) => (c > 1 ? c - 1 : c));
  const handleAdd = () => onAdd(count);

  return (
    <div className="d-flex align-items-center gap-2">
      <button className="btn" onClick={dec} disabled={count <= 1}>−</button>
      <span>{count}</span>
      <button className="btn" onClick={inc} disabled={count >= stock}>+</button>
      <button className="btn primary" onClick={handleAdd} disabled={stock === 0}>
        Agregar al carrito
      </button>
    </div>
  );
}
