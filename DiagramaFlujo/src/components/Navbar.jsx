import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-brand">Modelado · Simuladores</div>
      <nav className="nav-links">
        <NavLink to="/" end className="nav-item">Inicio</NavLink>
        <NavLink to="/inventario-azucar" className="nav-item">Inventario Azúcar</NavLink>
        <NavLink to="/juego-siete" className="nav-item">Juego del 7</NavLink>
        <NavLink to="/granja-huevos" className="nav-item">Granja</NavLink>
        <NavLink to="/tienda-horas" className="nav-item">Tienda por Horas</NavLink>
        <NavLink to="/deposito-plazo" className="nav-item">Plazo Fijo</NavLink>
      </nav>
    </header>
  );
}
