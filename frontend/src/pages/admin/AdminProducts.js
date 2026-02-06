import { useEffect, useState, useCallback } from "react";
import { getProducts, deleteProduct } from "../../services/api";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = useCallback(async () => {
    try {
      const res = await getProducts();
      setProducts(res.data.content || []);
    } catch (error) {
      console.error("Fetch products failed:", error);
      alert("Failed to load products");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await deleteProduct(id);
      setProducts(prev => prev.filter(p => p.productId !== id));
      alert("Product deleted successfully");
    } catch (error) {
      console.error("Delete failed:", error);

      if (error.response?.status === 401) {
        alert("Session expired. Please login again.");
      } else {
        alert("Delete failed");
      }
    }
  };

  if (loading) return <p>Loading products...</p>;

  return (
    <div style={{ maxWidth: 800, margin: "40px auto" }}>
      <h2>Admin Products</h2>

      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        products.map(p => (
          <div
            key={p.productId}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 10,
              padding: 10,
              border: "1px solid #ddd"
            }}
          >
            <span>
              {p.productName} — ₹{p.price}
            </span>

            <button
              style={{ background: "red", color: "white" }}
              onClick={() => handleDelete(p.productId)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}
