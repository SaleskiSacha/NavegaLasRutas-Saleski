import { useCart } from "../context/CartContext.jsx";
import Badge from "react-bootstrap/Badge";

export default function CarWidget() {
  const { count } = useCart();

  return (
    <button className="cart-btn">
      🛒 <Badge bg="secondary">{count}</Badge>
    </button>
  );
}
