import { useEffect, useState } from "react";
import { getMyOrders } from "../services/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const res = await getMyOrders();
      setOrders(res.data);
    } catch (err) {
      console.error("Failed to load orders", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading orders...</p>;

  return (
    <div style={{ maxWidth: 900, margin: "40px auto" }}>
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.orderId}
            style={{
              border: "1px solid #ddd",
              padding: 15,
              marginBottom: 20,
              borderRadius: 6
            }}
          >
            <h4>Order #{order.orderId}</h4>
            <p>Status: {order.status}</p>
            <p>Total: ₹{order.totalAmount}</p>

            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.productName} × {item.quantity} — ₹{item.price}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
