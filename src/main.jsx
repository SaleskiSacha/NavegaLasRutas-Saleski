import React from 'react';
import ReactDOM from 'react-dom/client';
// Importamos BrowserRouter para habilitar el enrutamiento del lado del cliente.
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
// Importamos los estilos globales. Cambiar aquí afectará toda la app.
import './styles/base.css';

import 'bootstrap/dist/css/bootstrap.min.css';

// Creamos la raíz y envolvemos la App en BrowserRouter.
// BrowserRouter usa la API History para administrar las rutas sin recargar la página.
// Si tu aplicación se aloja en un subdirectorio o ves problemas de rutas, considera usar HashRouter.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);