import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const CartPage = () => {
  const { cart = [], removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

const handleCheckout = () => {
  navigate("/checkout");
};


  if (cart.length === 0) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-xl font-semibold">Your cart is empty</h2>
        <Link to="/" className="text-blue-500 underline">
          Go back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      <div className="space-y-6">
        {cart.map((item) => {
          const id = item.id || item._id; // ✅ consistent ID handling
          return (
            <div
  key={id}
  className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b pb-4 gap-4"
>

              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded"
                />
                <div>
                  <h2 className="text-lg font-bold">{item.name}</h2>
                  <p>₦{item.price.toLocaleString()}</p>
                  <div className="flex items-center mt-2 gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(id, Math.max(1, item.quantity - 1))
                      }
                      className="bg-gray-300 px-2 rounded"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(id, item.quantity + 1)}
                      className="bg-gray-300 px-2 rounded"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(id)}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          );
        })}
      </div>

      <div className="text-right mt-6">
        <h2 className="text-xl font-bold">Total: ₦{total.toLocaleString()}</h2>
        <button
          onClick={handleCheckout}
          className="mt-4 bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;
