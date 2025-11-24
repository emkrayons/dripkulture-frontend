import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const OrderDetailsPage = () => {
  const { id } = useParams(); // order ID from URL
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/orders/details/${id}`);
        setOrder(res.data);
      } catch (error) {
        console.error("Error fetching order details:", error);
      }
    };
    fetchOrder();
  }, [id]);

  if (!order) {
    return <p className="text-center mt-10">Loading order details...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Order #{order._id}</h1>
      <p className="mb-2">Placed on: {new Date(order.createdAt).toLocaleString()}</p>
      <p className="mb-4">Customer: {order.customer.name} ({order.customer.email})</p>

      <h2 className="text-xl font-semibold mb-2">Items</h2>
      <div className="space-y-4">
        {order.items.map((item, index) => (
          <div key={index} className="flex items-center gap-4 border-b pb-2">
            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
            <div>
              <p>{item.name}</p>
              <p>₦{item.price.toLocaleString()} × {item.quantity}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-right">
        <h2 className="text-lg font-bold">Total: ₦{order.total.toLocaleString()}</h2>
      </div>

      <Link to="/orders" className="mt-6 inline-block text-blue-500 underline">
        ← Back to Orders
      </Link>
    </div>
  );
};

export default OrderDetailsPage;
