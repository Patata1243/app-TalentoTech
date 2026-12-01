export const validateProduct = (product) => {
    const errors = {};

    if (!product.nombre.trim()) {
        errors.nombre = "El nombre es obligatorio*";
    }

    if (!product.precio || product.precio <= 0) {
        errors.precio = "El precio debe ser mayor a 0*";
    }

    if (!product.descripcion.trim()) {
        errors.descripcion = "La descripción es obligatoria*"
    }

    if (!product.categoria.trim()) {
        errors.categoria = "La categoría es obligatoria*"
    }

    if (!product.file && !product.imagen) {
        errors.file = "La imagen es obligatoria*";
    }
    return errors;
}