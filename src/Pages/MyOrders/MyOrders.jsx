import { useEffect, useState } from "react";
import "./MyOrders.css";
import { Link } from "react-router-dom";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/orders/my-orders", {
      method: "GET",
      credentials: "include",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load your orders. Please log in again.");
        }
        return response.json();
      })
      .then((data) => {
        setOrders(data);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading your orders...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="my-orders-page">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.orderId}>
            <h3>Order ID: {order.orderId}</h3>
            <p>Total: ₹{order.totalAmount}</p>
            <p>Payment Method: {order.paymentMethod}</p>
            <p>Order Status: {order.status}</p>
            <p>Payment Status: {order.paymentStatus}</p>

            <div className="order-items">
              {order.items?.map((item) => (
                <div className="order-item" key={item.productId}>
                  <Link
                    to={`/products/${item.productId}`}
                    className="order-product-link"
                  >
                    {item.imageUrl && (
                      <img
                        className="order-product-image"
                        src={item.imageUrl}
                        alt={item.productName}
                      />
                    )}

                    <h4>{item.productName}</h4>
                  </Link>

                  <div className="order-item-details">
                    <p>Quantity: {item.quantity}</p>
                    <p>Price: ₹{item.pricePerUnit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;
