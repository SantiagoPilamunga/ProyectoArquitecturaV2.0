import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../services/product.service";
import "../css/product-detail.css";


export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProductById(id).then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <p>Cargando detalle...</p>;

  return (
  <div className="product-detail-page">
    <h2>Detalle del Producto</h2>

    <div className="product-detail-card">
      <p><strong>Nombre:</strong> {product.name}</p>
      <p><strong>Precio:</strong> ${product.price}</p>
      <p><strong>Descripción:</strong> {product.description}</p>
      <p><strong>Stock:</strong> {product.stock}</p>
    </div>
  </div>
);

}
