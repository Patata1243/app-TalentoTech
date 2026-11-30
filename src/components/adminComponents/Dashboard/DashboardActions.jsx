import { Link } from "react-router-dom"

export const DashboardActions = () => {
    return (
    <div>
        <h3>Acciones rápidas</h3>
        <Link to="/admin/products/new">
        Cargar Producto
        </Link>

        <Link to="#">
        Modificar Producto
        </Link>

        <Link to="#">
        Eliminar Producto
        </Link>
    </div>)
}