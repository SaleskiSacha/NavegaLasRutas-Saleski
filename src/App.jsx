import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import ItemListContainer from './containers/ItemListContainer.jsx';
import ItemDetailContainer from './containers/ItemDetailContainer.jsx';

// Componente de fallback para rutas no encontradas.
function NotFound() {
  return (
    <div className="container">
      <h2>404 – Página no encontrada</h2>
      <p>La ruta a la que navegaste no existe.</p>
    </div>
  );
}


export default function App() {
  return (
    <div>
      {/* El menú de navegación se renderiza siempre */}
      <NavBar />
      {/* Las rutas definen qué vista se muestra según la URL */}
      <Routes>
        {/* Ruta principal: muestra todos los productos */}
        <Route path="/" element={<ItemListContainer greeting="Catálogo Merino" />} />
        {/* Ruta para categorías: catId viene de la URL */}
        <Route path="/categoria/:catId" element={<ItemListContainer />} />
        {/* Ruta para el detalle de un producto: id viene de la URL */}
        <Route path="/item/:id" element={<ItemDetailContainer />} />
        {/* Ruta comodín para manejar URLs no contempladas */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
