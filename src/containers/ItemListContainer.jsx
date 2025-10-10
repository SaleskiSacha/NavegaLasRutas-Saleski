import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../config.js";
import ItemList from "../components/ItemList.jsx";

export default function ItemListContainer({ greeting = "Catálogo" }) {
  const { catId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setErr(null);

    (async () => {
      try {
        console.log("[FB] Consultando products… catId:", catId);
        const ref = collection(db, "products");
        const q = catId ? query(ref, where("category", "==", catId)) : ref;
        const snap = await getDocs(q);
        const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        console.log("[FB] docs:", data);
        if (alive) setItems(data);
      } catch (e) {
        console.error("[FB] ERROR getDocs:", e);
        if (alive) setErr(e.message || "Error cargando productos");
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => { alive = false; };
  }, [catId]);

  if (loading) return <p className="container">Cargando…</p>;
  if (err)     return <p className="container" style={{ color: "crimson" }}>Error: {err}</p>;
  if (!items.length) return <p className="container">No hay productos para esta categoría.</p>;

  return (
    <div className="container mt-4">
      <ItemList items={items} />
    </div>
  );
}
