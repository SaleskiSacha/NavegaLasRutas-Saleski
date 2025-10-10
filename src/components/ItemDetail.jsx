import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import ItemCount from "./ItemCount.jsx";

export default function ItemDetail({ item }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  if (!item) return null;

  // Función que se ejecuta al agregar al carrito
  const handleAdd = (qty) => {
    addItem(item, qty); // ✅ usa tu CartContext real
    setAdded(true);
  };

  return (
    <div className="container mt-4">
      <section className="detail d-flex gap-4 align-items-start flex-wrap">
        {/* Imagen del producto */}
        <img
          src={item.image}
          alt={item.title}
          style={{
            width: "100%",
            maxWidth: 480,
            borderRadius: "14px",
            maxHeight: 420,
            objectFit: "cover",
          }}
        />

        {/* Información */}
        <div style={{ flex: 1 }}>
          <span className="badge">Merino {item.unit}</span>
          <h2 style={{ marginTop: 8 }}>{item.title}</h2>
          <p style={{ fontSize: 22, fontWeight: 800 }}>
            $ {Number(item.price).toLocaleString("es-AR")}
            <small style={{ color: "#6b7280" }}> / {item.unit}</small>
          </p>
          <p style={{ color: "#6b7280" }}>Categoría: {item.category}</p>

          {/* 👇 Muestra el contador solo si aún no se agregó */}
          {!added ? (
            <ItemCount stock={item.stock} initial={1} onAdd={handleAdd} />
          ) : (
            <div>
              <p className="text-success fw-bold mt-3">
                ✅ Producto agregado al carrito
              </p>
              <a href="/cart" className="btn btn-primary mt-2">
                Ver carrito
              </a>
            </div>
          )}

          <p className="footer-tip mt-3 text-muted">
            La mejor lana de todas 🧶.
          </p>
        </div>
      </section>
    </div>
  );
}
