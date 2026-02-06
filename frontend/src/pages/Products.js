import React, { useEffect, useState } from "react";
import { fetchProducts } from "../services/productService";

const Products = ({ searchTerm }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchProducts(searchTerm)
      .then((res) => {
        setProducts(res.data.content); // Page<Product>
      })
      .catch((err) => {
        console.error("Error fetching products", err);
      })
      .finally(() => setLoading(false));
  }, [searchTerm]);

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  if (products.length === 0)
    return <h2 style={{ textAlign: "center" }}>No products found</h2>;

  return (
    <div style={styles.grid}>
      {products.map((p) => (
        <div key={p.productId} style={styles.card}>
          <img
            src={p.imageUrl || "https://via.placeholder.com/150"}
            alt={p.productName}
            style={styles.img}
          />
          <h3>{p.productName}</h3>
          <p>₹{p.price}</p>
        </div>
      ))}
    </div>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "20px",
    padding: "20px",
  },
  card: {
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "8px",
    textAlign: "center",
  },
  img: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
  },
};

export default Products;
