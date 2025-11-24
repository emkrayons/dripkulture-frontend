import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-cover hover:scale-100 transition-transform duration-500"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold text-white">{product.name}</h2>
        <p className="text-gray-400 mt-1">
          ₦{product.price.toLocaleString()}
        </p>
        <Link
          to={`/product/${product._id}`}
          className="inline-block mt-3 text-purple-500 font-medium hover:text-purple-400 transition"
        >
          View Product →
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
