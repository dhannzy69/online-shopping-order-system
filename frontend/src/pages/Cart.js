import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "../styles/cart.css";

const Cart = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
  } = useCart();

  const navigate = useNavigate();

  if (cart.length === 0) {
    return <h3 className="empty-text">Your cart is empty</h3>;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <div className="cart-left">
        <h2>Shopping Cart</h2>

        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img
              src={item.imageUrl || "https://via.placeholder.com/120"}
              alt={item.productName}
            />

            <div className="cart-info">
              <h4>{item.productName}</h4>
              <p>₹{item.price}</p>

              <div className="qty">
                <button onClick={() => decreaseQuantity(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQuantity(item.id)}>+</button>
              </div>
            </div>

            <button
              className="remove"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-right">
        <h3>Subtotal</h3>
        <h2>₹{total}</h2>

        <button
          className="checkout-btn"
          onClick={() => navigate("/checkout")}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
