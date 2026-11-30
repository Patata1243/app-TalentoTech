import { Navigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = AuthContext();

  if (loading) return <p>Cargando...</p>;

  if (!user) return <Navigate to="/admin/login" />;

  return children;
};
