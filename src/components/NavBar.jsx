
import { Link, NavLink } from "react-router-dom";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import { CATEGORIES } from "../data/products.js";
import CarWidget from "./CarWidget.jsx";


const LABELS = {
  "tops-merino": "Tops Merino (kg)",
  "lanas-menor": "Lanas x menor",
  "mantas": "Mantas",
};

export default function NavBar() {
  return (
    <header className="header">
      {/* Logo que vuelve a home */}
      <Link to="/" className="logo">
        Lanería Merino
      </Link>

      <nav className="nav d-flex align-items-center gap-3">
        {/* Dropdown de categorías */}
        <DropdownButton
          id="dropdown-basic-button"
          title="Categorías"
          variant="light" // usa colores neutros, base.css se encarga del resto
        >
          {CATEGORIES.map((cat) => (
            <Dropdown.Item as={NavLink} to={`/categoria/${cat}`} key={cat}>
              {LABELS[cat] ?? cat}
            </Dropdown.Item>
          ))}
        </DropdownButton>

        {/* Carrito */}
        <CarWidget />
      </nav>
    </header>
  );
}
