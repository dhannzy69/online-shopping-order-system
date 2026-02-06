import { Link } from "react-router-dom";

const OrderSuccess = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>🎉 Order Placed Successfully!</h1>
      <p>Thank you for shopping with MyStore.</p>

      <Link to="/">
        <button style={{ padding: "10px 20px", marginTop: "20px" }}>
          Continue Shopping
        </button>
      </Link>
    </div>
  );
};

export default OrderSuccess;
