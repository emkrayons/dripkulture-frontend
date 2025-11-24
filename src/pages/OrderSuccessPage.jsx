import { Link } from "react-router-dom";

const OrderSuccessPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-4">🎉 Order Placed!</h1>
        <p className="text-lg mb-6 text-black">
          Thank you for your purchase. We’ll start processing your order right away.
        </p>
        
        <div className="flex gap-4 justify-center">
          <Link
            to="/"
            className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition"
          >
            Continue Shopping
          </Link>

          <Link
            to="/orders"
            className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 transition"
          >
            View My Orders
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
