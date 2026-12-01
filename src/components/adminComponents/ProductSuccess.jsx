import { Link, useParams } from "react-router-dom";

export const ProductSuccess = () => {
  const { id } = useParams();

  return (
    <section>
      <div>
        <h2>Producto cargado con éxito!</h2>
        <p>ID del producto: {id}</p>
      </div>
      <div>
        <h2>
          <Link to="/admin/products/new">Cargar otro producto</Link>
          <Link to="/admin/dashboard">Volver al panel</Link>
        </h2>
      </div>
    </section>
  );
};
