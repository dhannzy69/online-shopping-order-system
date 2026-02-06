import { useState } from "react";
import axios from "axios";

export default function AddProduct() {
  const [product, setProduct] = useState({
    productName: "",
    description: "",
    price: "",
    stockQuantity: "",
    imageUrl: ""
  });

  const submit = async () => {
    try {
      await axios.post(
        "http://localhost:8080/api/products",
        {
          productName: product.productName,
          description: product.description,
          price: Number(product.price),
          stockQuantity: Number(product.stockQuantity),
          imageUrl: product.imageUrl || null
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      alert("✅ Product added successfully");
    } catch (err) {
      console.error("ADD PRODUCT ERROR:", err.response?.data || err.message);
      alert("❌ Failed to add product");
    }
  };

  return (
    <div>
      <h2>Add Product (Admin)</h2>

      <input placeholder="Product Name"
        onChange={e => setProduct({ ...product, productName: e.target.value })}
      />

      <input placeholder="Description"
        onChange={e => setProduct({ ...product, description: e.target.value })}
      />

      <input type="number" placeholder="Price"
        onChange={e => setProduct({ ...product, price: e.target.value })}
      />

      <input type="number" placeholder="Stock Quantity"
        onChange={e => setProduct({ ...product, stockQuantity: e.target.value })}
      />

      <input placeholder="Image URL (http://...)"
        onChange={e => setProduct({ ...product, imageUrl: e.target.value })}
      />

      <button onClick={submit}>Add Product</button>
    </div>
  );
}
