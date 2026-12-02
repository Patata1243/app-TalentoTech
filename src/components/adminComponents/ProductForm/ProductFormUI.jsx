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
      <form className="bg-gray-700 border-4 border-blue-950 p-4 space-y-8" onSubmit={onSubmit}>
        <h2 className="text-sm font-medium">Datos del producto.</h2>

        <div>
          <label>
            Nombre: 
            <input
              type="text"
              name="nombre"
              value={product.nombre}
              onChange={onChange}
            />
            {errors.nombre && <p>{errors.nombre}</p>}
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
            {errors.precio && <p>{errors.precio}</p>}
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
            {errors.categoria && <p>{errors.categoria}</p>}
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
              <p>{errors.descripcion}</p>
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

        <button className="text-lg font-semibold p-2 border-2" type="submit" disabled={loading}>
          {loading ? "Guardando producto..." : "Guardar"}
        </button>

        <button className="text-lg font-semibold p-2 border-2" type="button">
          <Link to="/admin/products">Cancelar</Link>
          </button>

        {errors.general && <p className="error">{errors.general}</p>}
      </form>
      
        
    </section>
  );
};
