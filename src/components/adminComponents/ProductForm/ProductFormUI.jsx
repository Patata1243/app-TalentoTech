import { Link } from "react-router-dom";

export const ProductFormUI = ({
  product,
  errors,
  loading,
  onChange,
  onFileChange,
  onSubmit,
}) => {
  return (
    <section>
      <form className="product-form" onSubmit={onSubmit}>
        <h2>Datos del producto</h2>

        <div>
          <label>
            Nombre:
            <input
              type="text"
              name="nombre"
              value={product.nombre}
              onChange={onChange}
            />
            {errors.nombre && <p className="error">{errors.nombre}</p>}
          </label>
        </div>

        <div>
          <label>
            Precio:
            <input
              type="number"
              name="precio"
              value={product.precio}
              onChange={onChange}
              min="0"
            />
            {errors.precio && <p className="error">{errors.precio}</p>}
          </label>
        </div>

        <div>
          <label>
            Categoría:
            <input
              type="text"
              name="categoria"
              value={product.categoria}
              onChange={onChange}
            />
            {errors.categoria && <p className="error">{errors.categoria}</p>}
          </label>
        </div>

        <div>
          <label>
            Descripción:
            <textarea
              name="descripcion"
              value={product.descripcion}
              onChange={onChange}
            />
            {errors.descripcion && (
              <p className="error">{errors.descripcion}</p>
            )}
          </label>
        </div>

        <div>
          <label>
            Imagen:
            <input type="file" accept="image/*" onChange={onFileChange} />
            {errors.file && <p className="error">{errors.file}</p>}
          </label>
        </div>

        <button className="" type="submit" disabled={loading}>
          {loading ? "Guardando producto..." : "Guardar"}
        </button>

        {errors.general && <p className="error">{errors.general}</p>}
      </form>
      
        <button className="" to><Link to="/admin/products">Cancelar</Link></button>
    </section>
  );
};
