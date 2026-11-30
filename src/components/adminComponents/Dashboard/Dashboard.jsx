import { Link } from "react-router-dom"

import { DashboardActions } from "./DashboardActions"
import { useAuth } from "../../../context/AuthContext"

export const Dashboard = () => {
    const {logout} = useAuth();

    return (
        <div>
            <section>
                <h2>Panel de Administrador</h2>
                <p>¿Qué desea realizar hoy?</p>
                <DashboardActions/>
                <p>Problemas en cómo utilizar este panel?<Link to="/admin/help">Más ayuda</Link></p>
            </section>
            <section>
                <Link to="/">Volver a la tienda</Link>
                <button onClick={logout}>Cerrar Sesión</button>
            </section>
        </div>
    )
}