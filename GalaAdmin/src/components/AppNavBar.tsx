import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { ShoppingCart, Bell, User } from 'react-feather'; // Usaremos 'react-feather' para los iconos
import 'bootstrap/dist/css/bootstrap.min.css';
import ThemeToggle from './ThemeToggle';

// Define la interfaz para los enlaces de navegación
interface NavLink {
    name: string;
    path: string;
}

// Datos de navegación basados en el diseño
const navLinks: NavLink[] = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Deals', path: '/deals' },
    { name: 'Support', path: '/support' },
];

const AppNavbar: React.FC = () => {
    // Puedes usar useState o un hook de routing aquí para manejar el estado activo
    const activePath = '/';

    return (
        <Navbar bg="white" expand="lg" className="border-bottom shadow-sm">
            <Container>
                {/* 🛍️ Logotipo / Nombre del E-commerce */}
                <Navbar.Brand href="#home" className="fw-bold fs-4">
                    E-commerce
                </Navbar.Brand>

                {/* Botón de Hamburguesa para Móviles */}
                <Navbar.Toggle aria-controls="basic-navbar-nav" />

                {/* Contenido del Navbar (Colapsable) */}
                <Navbar.Collapse id="basic-navbar-nav">

                    {/* Enlaces Principales (Centrados o a la izquierda) */}
                    <Nav className="mx-auto">
                        {navLinks.map((link) => (
                            <Nav.Link
                                key={link.name}
                                href={link.path}
                                // Resalta el enlace activo (simulación)
                                className={link.path === activePath ? 'text-primary fw-semibold' : 'text-secondary'}
                            >
                                {link.name}
                            </Nav.Link>
                        ))}
                    </Nav>

                    {/* Iconos y Botones (A la derecha) */}
                    <Nav className="ms-auto d-flex align-items-center">

                        {/* Ícono del Carrito */}
                        <Button variant="link" className="p-2 text-dark position-relative">
                            <ShoppingCart size={20} />
                        </Button>

                        {/* Ícono de Notificaciones */}
                        <Button variant="link" className="p-2 text-dark position-relative">
                            <Bell size={20} />
                            {/* Círculo de notificación, como se ve en el diseño */}
                            <span
                                className="position-absolute translate-middle p-1 bg-warning border border-light rounded-circle"
                                style={{ top: '8px', right: '8px' }}
                            >
                                <span className="visually-hidden">New alerts</span>
                            </span>
                        </Button>

                        {/* Ícono de Usuario (Avatar) */}
                        <Button
                            variant="light"
                            className="rounded-circle p-2 ms-2 d-flex align-items-center justify-content-center"
                            style={{ width: '35px', height: '35px' }}
                        >
                            <User size={18} />
                        </Button>
                        <ThemeToggle /> {/* Agregamos el botón de toggle aquí */}
                    </Nav>

                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default AppNavbar;