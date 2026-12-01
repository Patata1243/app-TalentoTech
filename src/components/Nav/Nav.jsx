import "./Nav.css";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export const Nav = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();
  const { user, logout } = useAuth();

  return (
    <nav className="nav">
      {user?.rol === "admin" && (<Link to="/admin/dashboard">Dashboard</Link>)}
      <Link to="/">Inicio</Link>
      <Link to="/products">Productos</Link>
      <Link to="/sales">Ofertas</Link>
      <Link to="/contact">Contacto</Link>
      <Link to="/cart">
        Carrito
        {totalItems > 0 && <span className="inCart"> [ {totalItems} ]</span>}
      </Link>
      {user ? (
        <button onClick={logout}>
          Cerrar Sesión
        </button>) : (
            <>
              <Link to="/admin/login">Iniciar Sesion</Link>
              <Link to="/register">Registrarse</Link>
            </>
          )}
    </nav>
  );
};
