import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { FaShoppingCart } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const cartCount = Array.isArray(cart)
    ? cart.reduce((acc, item) => acc + item.quantity, 0)
    : 0;

  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-gray-950 text-gray-200 px-6 py-4 shadow-lg top-0 left-0 z-50">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold tracking-wide text-purple-500 hover:text-purple-400 transition-all"
        >
          Drip<span className="text-white">Kulture</span>
        </Link>

        {/* Hamburger for mobile */}
        <button
          className="md:hidden text-white text-2xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-lg">
          <Link
            to="/"
            className="hover:text-purple-400 transition-colors duration-200"
          >
            Home
          </Link>

          <Link
            to="/cart"
            className="relative flex items-center hover:text-purple-400 transition-colors"
          >
            <FaShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs font-bold px-1.5 rounded-full">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <>
              <span className="text-purple-400 text-sm italic">
                {user.email.split("@")[0]}
              </span>
              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-md text-sm font-semibold transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-purple-400 transition-colors duration-200"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-4 py-1.5 rounded-md font-medium transition"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-gray-900 border border-gray-800 rounded-xl mt-3 p-4 flex flex-col space-y-3 text-lg"
          >
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="hover:text-purple-400 transition"
            >
              Home
            </Link>

            <Link
              to="/cart"
              onClick={() => setIsOpen(false)}
              className="relative flex items-center hover:text-purple-400 transition"
            >
              <FaShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs font-bold px-1.5 rounded-full">
                  {cartCount}
                </span>
              )}
              <span className="ml-2">Cart</span>
            </Link>

            {user ? (
              <>
                <span className="text-gray-400 text-sm italic">
                  {user.email.split("@")[0]}
                </span>
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-md text-sm font-semibold transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-purple-400 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-3 py-1 rounded-md transition text-center"
                >
                  Register
                </Link>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
