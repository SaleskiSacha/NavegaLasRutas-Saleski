import { useCart } from "../context/CartContext.jsx";

export default function Cart() {
  const { cart, removeItem, clearCart, totalPrice } = useCart();

  if (cart.length === 0)
    return <div className="container"><h3>Tu carrito está vacío 🧺</h3></div>;

  return (
    <div className="container mt-4">
      <h2>Carrito de compras</h2>
      <ul className="list-group mb-3">
        {cart.map((item) => (
          <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <h5>{item.title}</h5>
              <small>{item.quantity} x ${item.price}</small>
            </div>
            <strong>${item.price * item.quantity}</strong>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => removeItem(item.id)}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
      <h4>Total: ${totalPrice()}</h4>
      <button className="btn btn-warning me-2" onClick={clearCart}>
        Vaciar carrito
      </button>
    </div>
  );
}

