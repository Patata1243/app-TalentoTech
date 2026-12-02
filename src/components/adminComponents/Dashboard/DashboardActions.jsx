import { Link } from "react-router-dom"

export const DashboardActions = () => {
    return (
    <div>
        <h3 className="text-lg font-semibold">Acciones rápidas</h3>
        <section className="text-lg font-semibold">
            <Link to="/admin/products/new">
            Crear Producto
            </Link>
        </section>
        <section className="text-lg font-semibold">
            <Link to="/admin/products">
            Administrar Productos
            </Link>
        </section>
    </div>)
}