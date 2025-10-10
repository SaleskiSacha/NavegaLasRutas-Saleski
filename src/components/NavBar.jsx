import { Link, NavLink } from 'react-router-dom';
import Dropdown from 'react-bootstrap/Dropdown';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import CartWidget from './CarWidget.jsx'; 


const CATEGORIES = [
  { id: 'Tops-merino', label: 'Tops Merino (kg)' },
  { id: 'x-menor', label: 'Lanas x menor' },
  { id: 'mantas', label: 'Mantas' },
];

export default function NavBar() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary" style={{ background: 'transparent' }}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand">LanaSur</Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto" style={{ gap: 8 }}>
          

            {/* Dropdown de categorías */}
            <Dropdown>
              <Dropdown.Toggle id="dropdown-categorias" variant="outline-secondary">
                Categorías
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {CATEGORIES.map(cat => (
                  <Dropdown.Item key={cat.id} as={Link} to={`/categoria/${cat.id}`}>
                    {cat.label}
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>
          </Nav>

          {/* Carrito (solo icono/contador) */}
          <CartWidget />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}