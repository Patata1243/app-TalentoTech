import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { validateProduct } from "../../../utils/validateProduct";
import { ProductFormUI } from "./ProductFormUI";
import { uploadImage } from "../../../services/uploadImage";
import { createProduct, getProductById, updateProduct } from "../../../services/productsService";

const initialProduct = {
  nombre: "",
  precio: "",
  categoria: "",
  descripcion: "",
  imagen: "",
};

export const ProductFormContainer = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditing = Boolean(id);
  const [loading, setLoading] = useState(false);
  const [loadingProduct, setLoadingProduct] = useState(Boolean(id));
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);
  const [product, setProduct] = useState(initialProduct);

  useEffect(() => {

    const loadProduct = async () => {
      if (!id) {
        setProduct(initialProduct);
        setFile(null);
        setLoadingProduct(false);
        return;
      }

      setLoadingProduct(true);
      setErrors({});

      try {
        const existingProduct = await getProductById(id);

        if (!existingProduct) {
          setErrors({
            general: "No se encontró el producto.",
          });
          return;
        }

        const productData = { ...existingProduct };
        delete productData.id;

        setProduct({
          ...initialProduct,
          ...productData,
          precio: String(productData.precio ?? "No se encuentra el precio."),
        });

      } catch (error) {
        console.error(error);
        
        setErrors({
            general: "Error al cargar el producto.",
          });

      } finally {
          setLoadingProduct(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0] || null;
    setFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});
    const newErrors = validateProduct({
      ...product,
      file,
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      const imageURL = file
        ? await uploadImage(file)
        : product.imagen;

      const productData = {
        ...product,
        precio: Number(product.precio),
        imagen: imageURL,
      };

      if (isEditing) {

        await updateProduct(id, productData);

        navigate("/admin/products", {
          replace: true,
        });

      } else {

        const newId = await createProduct(productData);

        setProduct(initialProduct);
        setFile(null);

        navigate("/admin/products/success/" + newId, {
          replace: true,
        });
      }

    } catch (error) {
      console.error(error);

      setErrors({
        general: error.message || "Error al guardar el producto.",
      });

    } finally {
      setLoading(false);
    }
  };

  if (loadingProduct) {
    return <p>Cargando producto...</p>;
  }

  return (
    <ProductFormUI
      product={product}
      errors={errors}
      loading={loading}
      isEditing={isEditing}
      onChange={handleChange}
      onFileChange={handleFileChange}
      onSubmit={handleSubmit}
    />
  );
};