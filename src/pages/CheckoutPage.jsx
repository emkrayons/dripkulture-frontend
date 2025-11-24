import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { PaystackButton } from "react-paystack";
import axios from "axios";
import { useAuth } from "../context/AuthContext"; // ✅ Ensure context is available
import toast from "react-hot-toast";

const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY;

const CheckoutPage = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // ✅ Get logged-in user or fallback from localStorage
  const { user } = useAuth ? useAuth() : { user: null };
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const activeUser = user || storedUser;

  const name = activeUser?.name || "Guest User";
  const email = activeUser?.email || "guest@example.com";

  // ✅ Handle successful payment
  const handleSuccess = async (reference) => {
    try {
      // 1️⃣ Create order
      const res = await axios.post("${import.meta.env.VITE_API_URL}/api/orders", {
        items: cart,
        total,
        customer: { name, email },
      });

      const orderId = res.data.orderId;

      // 2️⃣ Verify payment
      const verifyRes = await axios.post("${import.meta.env.VITE_API_URL}/api/paystack/verify", {
        reference: reference.reference,
        orderId,
      });

      if (verifyRes.data.message === "Payment verified") {
        clearCart();
        toast.success("Payment successful! 🎉");
        navigate(`/order-success/${orderId}`);
      } else {
        toast.error("Payment verification failed.");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      toast.error("Error during checkout. Please try again.");
    }
  };

  // ✅ Paystack button config
  const componentProps = {
    email,
    amount: total * 100, // amount in kobo
    publicKey,
    text: "Complete Payment",
    onSuccess: handleSuccess,
    onClose: () => toast("Payment cancelled."),
  };

  if (cart.length === 0) {
    return (
      <div className="text-center mt-20 text-gray-400">
        <h2 className="text-xl font-semibold mb-2">Your cart is empty 😕</h2>
        <p className="text-sm">Add some drips before checking out.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg mt-12 text-white">
      <h1 className="text-3xl font-bold mb-6 text-center text-purple-400">Checkout</h1>

      <div className="space-y-4 text-gray-200">
        {cart.map((item) => (
          <div key={item.id || item._id} className="flex justify-between items-center border-b border-gray-600 pb-2">
            <span>
              {item.name} <span className="text-gray-400">(x{item.quantity})</span>
            </span>
            <span className="font-semibold text-white">
              ₦{(item.price * item.quantity).toLocaleString()}
            </span>
          </div>
        ))}

        <hr className="border-gray-700 my-4" />

        <h2 className="text-2xl font-bold text-center">
          Total: <span className="text-purple-400">₦{total.toLocaleString()}</span>
        </h2>
      </div>

      <div className="mt-8 text-center">
        <PaystackButton
          {...componentProps}
          className="bg-purple-600 hover:bg-purple-700 px-8 py-3 text-lg font-semibold rounded-full shadow-md transition-all duration-300"
        />
      </div>
    </div>
  );
};

export default CheckoutPage;
