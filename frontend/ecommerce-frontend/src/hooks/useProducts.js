import { useEffect, useState } from "react";
import { getProducts } from "../services/product.service";

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProducts()
      .then(res => {
        const data = res.data;
        if (Array.isArray(data)) {
          setProducts(data);
        } else if (Array.isArray(data.content)) {
          setProducts(data.content);
        } else {
          setProducts([]);
        }
      })

      .catch(err => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return { products, loading, error };
};
