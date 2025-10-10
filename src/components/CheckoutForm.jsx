import { useState, useMemo } from "react";
import { Form, Button, Alert, Spinner, Card } from "react-bootstrap";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../config.js";
import { useCart } from "../context/CartContext.jsx"; // si ya tenés el CartContext
import { Link, useNavigate } from "react-router-dom";

export default function CheckoutForm() {
  const navigate = useNavigate();
  const { items, subtotal, clear } = useCart(); // items: [{id,title,price,qty,unit,image}]
  const [buyer, setBuyer] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [err, setErr] = useState(null);

  // Si el carrito está vacío, no tiene sentido mostrar el checkout
  if (!items.length && !orderId) {
    return (
      <div className="container mt-4">
        <Alert variant="warning">
          Tu carrito está vacío. <Link to="/">Volver al catálogo</Link>
        </Alert>
      </div>
    );
  }

  const isValid = useMemo(() => {
    const { name, email, phone } = buyer;
    return name.trim() && email.trim() && phone.trim();
  }, [buyer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBuyer((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr(null);

    if (!isValid) {
      setErr("Completá todos los campos.");
      return;
    }

    try {
      setLoading(true);

      // Armamos el payload de la orden
      const order = {
        buyer: {
          name: buyer.name.trim(),
          email: buyer.email.trim(),
          phone: buyer.phone.trim(),
        },
        items: items.map((it) => ({
          id: it.id,
          title: it.title,
          qty: it.qty,
          price: Number(it.price),
          unit: it.unit,
        })),
        total: Number(subtotal),
        createdAt: serverTimestamp(), // fecha del servidor
        status: "created",
      };

      // Guardamos en Firestore (colección "orders")
      const ordersRef = collection(db, "orders");
      const docRef = await addDoc(ordersRef, order);

      // guardamos el id para mostrarlo
      setOrderId(docRef.id);

      // limpiamos carrito
      clear();
    } catch (e) {
      console.error("Error creando orden:", e);
      setErr("Hubo un problema generando la orden. Intentalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="container mt-5" style={{ maxWidth: 640 }}>
        <Card className="p-4">
          <h3 className="mb-3">¡Gracias por tu compra! 🎉</h3>
          <p>
            Tu número de orden es: <strong>{orderId}</strong>
          </p>
          <p>
            Te enviamos los detalles al email ingresado. Podés seguir
            navegando el catálogo.
          </p>
          <div className="mt-3">
            <Button variant="primary" onClick={() => navigate("/")}>
              Volver al inicio
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mt-4" style={{ maxWidth: 640 }}>
      <h2 className="mb-3">Checkout</h2>

      <Card className="p-4">
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="buyerName">
            <Form.Label>Nombre y apellido</Form.Label>
            <Form.Control
              type="text"
              name="name"
              placeholder="Juan Pérez"
              value={buyer.name}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="buyerEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              placeholder="juan@mail.com"
              value={buyer.email}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="buyerPhone">
            <Form.Label>Teléfono</Form.Label>
            <Form.Control
              type="tel"
              name="phone"
              placeholder="+54 9 351 ..."
              value={buyer.phone}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {err && <Alert variant="danger">{err}</Alert>}

          <div className="d-flex justify-content-between align-items-center">
            <div className="text-muted">
              Total a pagar: <strong>$ {Number(subtotal).toLocaleString("es-AR")}</strong>
            </div>
            <Button type="submit" variant="primary" disabled={loading || !isValid}>
              {loading ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" /> Procesando…
                </>
              ) : (
                "Confirmar compra"
              )}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}
