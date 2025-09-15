import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ItemList from '../components/ItemList.jsx';
import { getProducts, getProductsByCategory } from '../services/api.js';

// ItemListContainer gestiona el estado de la lista de productos.
// Lee el parámetro de la URL (catId) y decide si filtrar por categoría o no.
// También maneja estados de carga y error.
export default function ItemListContainer({ greeting = 'Catálogo' }) {
    const { catId } = useParams();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        let active = true;
        setLoading(true);
        setError(null);

        // Elegimos la función según la presencia de catId
        const promise = catId ? getProductsByCategory(catId) : getProducts();

        promise
            .then((data) => {
                if (active) {
                    setItems(data);
                }
            })
            .catch((err) => {
                if (active) {
                    // En caso de error, guardamos el mensaje para mostrarlo en pantalla
                    setError(err.message);
                }
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        // Función de limpieza: evita actualizar el estado si el componente se desmonta
        return () => {
            active = false;
        };
    }, [catId]);

    if (loading) return <p className="container">Cargando…</p>;
    if (error) return <p className="container" style={{ color: 'crimson' }}>Error: {error}</p>;

    return (
        <div>
            <h2 className="container" style={{ paddingBottom: 0 }}>
                {greeting}
                {catId ? ` — ${catId}` : ''}
            </h2>
            <ItemList items={items} />
        </div>
    );
}