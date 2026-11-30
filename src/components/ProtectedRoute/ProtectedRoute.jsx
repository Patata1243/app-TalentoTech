import { Navigate } from "react-router-dom";
import { AuthProvider } from "../../context/AuthContext";

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = AuthProvider();

  if (loading) return <p>Cargando...</p>;

  if (!user) return <Navigate to="/admin/login" />;

  return children;
};
