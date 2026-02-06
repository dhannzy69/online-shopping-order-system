import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProductById(id).then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div
      style={{
        display: "flex",
        gap: 40,
        maxWidth: 1000,
        margin: "40px auto"
      }}
    >
      {/* LEFT: IMAGE */}
      <div style={{ flex: 1 }}>
        <img
          src={product.imageUrl || "https://via.placeholder.com/400"}
          alt={product.productName}
          style={{
            width: "100%",
            maxHeight: 400,
            objectFit: "contain",
            border: "1px solid #ddd"
          }}
        />
      </div>

      {/* RIGHT: DETAILS */}
      <div style={{ flex: 1 }}>
        <h2>{product.productName}</h2>

        <p style={{ color: "#555", marginTop: 10 }}>
          {product.description}
        </p>

        <h3 style={{ marginTop: 20 }}>₹{product.price}</h3>

        <button
          style={{
            marginTop: 20,
            padding: "10px 20px",
            fontSize: 16,
            cursor: "pointer"
          }}
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
