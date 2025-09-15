import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ItemDetail from '../components/ItemDetail.jsx';
import { getProductById } from '../services/api.js';

// ItemDetailContainer carga un producto específico a partir del id en la URL.
// Maneja estados de carga, error y producto no encontrado.
export default function ItemDetailContainer() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getProductById(id)
      .then((data) => {
        if (active) {
          setItem(data);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <p className="container">Cargando detalle…</p>;
  if (error) return <p className="container" style={{ color: 'crimson' }}>Error: {error}</p>;
  if (!item) return <p className="container">Producto no encontrado</p>;

  return <ItemDetail item={item} />;
}