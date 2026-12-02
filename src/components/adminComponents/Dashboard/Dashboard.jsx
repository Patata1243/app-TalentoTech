import { Link } from "react-router-dom"

import { DashboardActions } from "./DashboardActions"
import { useAuth } from "../../../context/AuthContext"

export const Dashboard = () => {
    const {logout} = useAuth();

    return (
        <div className="bg-gray-700 border-4 border-blue-950 p-4 space-y-8">
            <section>
                <h2 className="text-sm font-medium">Panel de Administrador</h2>
                <p className="mt-2 text-3xl font-bold tracking-tight">¿Qué desea realizar hoy?</p>
                <DashboardActions/>
                <p>Problemas en cómo utilizar este panel? <Link to="/admin/help">Haz click acá para más ayuda</Link></p>
            </section>
            <section>
                <p className="text-lg font-semibold"><Link to="/">Volver a la tienda</Link></p>
                <button onClick={logout}>Cerrar Sesión</button>
            </section>
        </div>
    )
}