import "../styles/home.css";
import React, { useEffect, useMemo, useState } from "react";
import { getProducts } from "../services/api";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Home = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const [products, setProducts] = useState([]);

  const search = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get("search")?.toLowerCase() || "";
  }, [location.search]);

  useEffect(() => {
    getProducts()
      .then(res => setProducts(res.data.content || []))
      .catch(err => console.error(err));
  }, []);

  const filteredProducts = useMemo(() => {
    if (!search) return products;
    return products.filter(p =>
      p.productName.toLowerCase().includes(search) ||
      p.description?.toLowerCase().includes(search)
    );
  }, [products, search]);

  return (
    <div className="home-container">
      {filteredProducts.length === 0 ? (
        <h3 className="no-products">No products found</h3>
      ) : (
        <div className="product-grid">
          {filteredProducts.map(p => (
            <div
              key={p.productId}
              className="product-card"
              onClick={() => navigate(`/product/${p.productId}`)}
            >
              <img
                src={p.imageUrl || "https://via.placeholder.com/150"}
                alt={p.productName}
              />

              <h4>{p.productName}</h4>
              <p className="desc">{p.description}</p>
              <p className="price">₹{p.price}</p>

              <button
                className="add-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(p);
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
