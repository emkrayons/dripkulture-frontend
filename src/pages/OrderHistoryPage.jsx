import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("${import.meta.env.VITE_API_URL}/api/orders/test@example.com")
      .then(res => setOrders(res.data))
      .catch(err => console.error("Error fetching orders:", err));
  }, []);

  if (orders.length === 0) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-xl font-semibold">No past orders</h2>
        <Link to="/" className="text-blue-500 underline">Start Shopping</Link>
      </div>
    );
  }
   
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Your Orders</h1>
      <div className="space-y-6">
        {orders.map(order => (
          <div key={order._id} className="border p-4 rounded">
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-semibold">Order ID: {order._id}</h2>
              {/* ✅ View Details Link */}
              <Link
                to={`/orders/${order._id}`}
                className="text-blue-500 underline"
              >
                View Details
              </Link>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              Placed on {new Date(order.createdAt).toLocaleDateString()}
            </p>
            <div className="space-y-2">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between">
                  <span>{item.name} × {item.quantity}</span>
                  <span>₦{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 font-bold">Total: ₦{order.total.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistoryPage;
