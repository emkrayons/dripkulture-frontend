import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Error fetching product:", err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-400 text-lg">
        Loading drip...
      </div>
    );

  if (!product) {
    return (
      <div className="text-center text-red-500 text-xl mt-20">
        Product not found 😢
      </div>
    );
  }

  return (
    <motion.div
      className="max-w-5xl mx-auto px-6 py-12 text-white bg-gradient-to-b from-gray-950 to-black rounded-2xl shadow-2xl"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Image Section */}
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-96 object-cover rounded-2xl shadow-lg hover:scale-105 transition-transform duration-500"
          whileHover={{ scale: 1.05 }}
        />

        {/* Details Section */}
        <div>
          <h1 className="text-4xl font-bold mb-3 text-purple-400">
            {product.name}
          </h1>
          <p className="text-gray-400 text-lg mb-6 leading-relaxed">
            {product.description}
          </p>
          <p className="text-2xl font-semibold text-white mb-8">
            ₦{product.price.toLocaleString()}
          </p>

          <motion.button
            onClick={() => {
              addToCart(product);
              toast.success(`${product.name} added to cart!`);
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-full font-semibold text-white transition-all duration-300 shadow-lg shadow-purple-600/7"
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetails;
