import { Navigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { useContext } from "react";

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return (
  <p>
    Cargando...
  </p>);

  if (!user) return (
  <Navigate to="/admin/login" replace />);

  if (user.rol !== "admin") {
    return (<Navigate to="/" replace />);
  }

  return children;
};
