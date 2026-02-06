import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import "../styles/payment.css";

const Payment = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const address = localStorage.getItem("checkoutAddress");

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const token = localStorage.getItem("token");

  const placeOrderCOD = async () => {
    try {
      await axios.post(
        "http://localhost:8080/api/orders",
        {
          items: cart.map(item => ({
            productId: item.id,
            quantity: item.quantity
          }))
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      clearCart();
      navigate("/order-success");

    } catch (err) {
      console.error("ORDER ERROR:", err.response?.data || err);
      alert("Order failed to place");
    }
  };

  const payNow = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8080/api/payments/create-order",
        { amount: totalAmount },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = res.data;

      const options = {
        key: data.key,
        amount: data.amount,
        currency: data.currency,
        order_id: data.orderId,
        handler: async function () {
          await placeOrderCOD();
        }
      };

      new window.Razorpay(options).open();

    } catch (err) {
      console.error("PAYMENT ERROR:", err.response?.data || err);
      alert("Payment failed");
    }
  };

  return (
    <div className="payment-page">
      <div className="payment-left">
        <h2>Payment Method</h2>

        <div className="payment-option">
          <b>Pay Online (Razorpay)</b>
          <button className="pay-btn" onClick={payNow}>
            Pay Now
          </button>
        </div>

        <div className="payment-option">
          <b>Cash on Delivery</b>
          <button className="pay-btn cod" onClick={placeOrderCOD}>
            Place Order
          </button>
        </div>
      </div>

      <div className="payment-right">
        <h3>Order Summary</h3>
        <p>Deliver to:</p>
        <p><b>{address}</b></p>
        <hr />
        <h2>₹{totalAmount}</h2>
      </div>
    </div>
  );
};

export default Payment;
