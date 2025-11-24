import { FaFacebook, FaInstagram, FaTwitter, FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 py-10 border-t border-gray-800 mt-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">DripKulture</h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Elevate your streetwear game with the latest urban fits. 
            Designed for those who live and breathe culture.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/cart" className="hover:text-white transition">Cart</a></li>
            <li><a href="/orders" className="hover:text-white transition">Orders</a></li>
            <li><a href="/login" className="hover:text-white transition">Login</a></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition">FAQs</a></li>
            <li><a href="#" className="hover:text-white transition">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex space-x-4 text-2xl">
            <a href="#" className="hover:text-purple-500 transition"><FaInstagram /></a>
            <a href="#" className="hover:text-purple-500 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-purple-500 transition"><FaFacebook /></a>
            <a href="#" className="hover:text-purple-500 transition"><FaTiktok /></a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-800 pt-6">
        © {new Date().getFullYear()} DripKulture. All rights reserved.<a href="https://quixotic-newsboy-c57.notion.site/ABOUT-ME-1f85df436f6d8078bbadfb4bdbe5fe1b"> Developed by emkrayons</a>
      </div>
    </footer>
  );
};

export default Footer;
