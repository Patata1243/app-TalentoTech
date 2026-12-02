import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getProducts, deleteProduct } from "../../services/productsService";

export const ProductAdminList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error(error);
        setError("No se pudieron cargar los productos.");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "¿Estás seguro de que querés eliminar este producto?"
    );

    if (!confirmDelete) return;

    try {
      await deleteProduct(id);

      setProducts((prev) =>
        prev.filter((product) => product.id !== id)
      );
    } catch (error) {
      console.error(error);
      setError("No se pudo eliminar el producto.");
    }
  };

  if (loading) {
    return <p>Cargando productos...</p>;
  }

  return (
    <section className="bg-gray-700 border-4 border-blue-950 p-4 space-y-8">
      <h2 className="text-lg font-semibold">Administrar productos</h2>

      <button className="text-lg font-semibold"
        onClick={() => navigate("/admin/products/new")}
      >
        Crear producto
      </button>

      {error && <p className="error">{error}</p>}

      {products.length === 0 ? (
        <p>No hay productos registrados.</p>
      ) : (
        products.map((product) => (
          <article key={product.id} >

            <img
              src={product.imagen}
              alt={product.nombre}
              width="100"
            />

            <h3>{product.nombre}</h3>

            <p>Precio: ${product.precio}</p>

            <p>Categoría: {product.categoria}</p>

            <button className="text-lg font-semibold p-2 border-2"
              onClick={() =>
                navigate(`/admin/products/edit/${product.id}`)
              }
            >
              Editar
            </button>

            <button className="text-lg font-semibold p-2 border-2"
              onClick={() => handleDelete(product.id)}
            >
              Borrar
            </button>

          </article>
        ))
      )}

      <Link to="/admin/dashboard">
        Volver al Dashboard
      </Link>
    </section>
  );
};