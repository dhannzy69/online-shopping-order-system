import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Checkout = () => {
  const { cart } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (cart.length === 0) {
      navigate("/cart");
    }
  }, [cart, navigate]);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const proceedToPayment = () => {
    if (!address.trim()) {
      alert("Please enter delivery address");
      return;
    }

    localStorage.setItem("checkoutAddress", address);
    navigate("/payment");
  };

  return (
    <div style={{ maxWidth: 800, margin: "40px auto" }}>
      <h2>Checkout</h2>

      <h3>Shipping Address</h3>
      <textarea
        rows="4"
        style={{ width: "100%", marginBottom: 20 }}
        placeholder="Enter delivery address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <h3>Order Summary</h3>
      {cart.map(item => (
        <p key={item.productId}>
          {item.productName} × {item.quantity} = ₹
          {item.price * item.quantity}
        </p>
      ))}

      <h3>Total: ₹{total}</h3>

      <button onClick={proceedToPayment}>
        Proceed to Payment
      </button>
    </div>
  );
};

export default Checkout;
