import React, { useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const CheckoutPage = () => {
  const { cart, clearCart } = useCart();
  const { user } = useAuth(); // 👈 Get the logged-in user

  // 🔥 Auto-fill email with logged-in user
  const loggedInEmail = user?.email || "";

  // 🔥 Calculate total from cart
  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const [formData, setFormData] = useState({
    fullname: "",
    phone: "",
    address: "",
  });

  const { fullname, phone, address } = formData;

  // Handle input changes
  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const startPaystack = async () => {
    if (!fullname || !phone || !address || !loggedInEmail) {
      alert("Please fill all fields");
      return;
    }

    try {
      // 1️⃣ CREATE ORDER
      const orderRes = await axios.post(
        "https://dripkulture-backend.onrender.com/api/orders",
        {
          customer: {
            name: fullname,
            email: loggedInEmail, // 👈 ALWAYS use logged-in email
            phone,
            address,
          },
          items: cart,
          total: total,
        }
      );

      const orderId = orderRes.data.orderId;

      // 2️⃣ START PAYSTACK
      const handler = PaystackPop.setup({
        key: "pk_test_54e017d92c889f54c0c853210950c2a4f0d28aeb",
        email: loggedInEmail, // 👈 Use logged-in email here too
        amount: total * 100,
        currency: "NGN",

        callback: function (response) {
          axios
            .post(
              "https://dripkulture-backend.onrender.com/api/paystack/verify",
              {
                reference: response.reference,
                orderId: orderId,
              }
            )
            .then(() => {
              localStorage.removeItem("cart");
              if (typeof clearCart === "function") clearCart();

              window.location.href = `/order-success/${orderId}`;
            })
            .catch(() => {
              alert("Payment verification failed");
            });
        },

        onClose: function () {
          alert("Payment window closed.");
        },
      });

      handler.openIframe();
    } catch (error) {
      console.error(error);
      alert("Unable to start checkout. Try again.");
    }
  };

  return (
    <div className="min-h-screen p-4 flex items-center justify-center">
      <div className="w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-center">Complete Checkout</h2>

        <p className="text-lg font-semibold mb-4 text-center">
          Order Total: ₦{total.toLocaleString()}
        </p>

        <div className="flex flex-col gap-3">
          <input
            type="text"
            name="fullname"
            value={fullname}
            onChange={onChange}
            placeholder="Full Name"
            className="border p-2 rounded"
          />

          {/* 🔒 Email auto-filled + disabled */}
          <input
            type="email"
            value={loggedInEmail}
            disabled
            className="border p-2 rounded bg-gray-800 cursor-not-allowed"
          />

          <input
            type="tel"
            name="phone"
            value={phone}
            onChange={onChange}
            placeholder="Phone Number"
            className="border p-2 rounded"
          />

          <textarea
            name="address"
            value={address}
            onChange={onChange}
            placeholder="Delivery Address"
            className="border p-2 rounded"
          />

          <button
            onClick={startPaystack}
            className="bg-black text-white py-3 rounded mt-4"
          >
            Pay ₦{total.toLocaleString()}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
