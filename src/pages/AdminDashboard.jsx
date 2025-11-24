// src/pages/AdminDashboard.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { FaTimes } from "react-icons/fa";

axios.defaults.baseURL = "${import.meta.env.VITE_API_URL}"; // backend base URL

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("products"); // products | orders | users

  // Data states
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  // Loading states
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // Form & edit state
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    category: "",
    stock: "",
  });
  const [editingProduct, setEditingProduct] = useState(null);

  // UI extras
  const [previewImage, setPreviewImage] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const storedUser = JSON.parse(localStorage.getItem("user") || "null");

  // Admin guard
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    if (!storedUser?.isAdmin) {
      toast.error("Access denied — admin only");
      navigate("/");
    }
    // fetch initial active tab data
    fetchAllProducts();
    fetchAllOrders();
    fetchAllUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // ---------- Fetchers ----------
  const fetchAllProducts = async () => {
    setLoadingProducts(true);
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get("/api/admin/products", config);
      setProducts(res.data);
    } catch (err) {
      console.error("Products fetch failed:", err.response?.data || err);
      toast.error("Failed to load products");
    } finally {
      setLoadingProducts(false);
    }
  };

  const fetchAllOrders = async () => {
    setLoadingOrders(true);
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get("/api/admin/orders", config);
      setOrders(res.data);
    } catch (err) {
      console.error("Orders fetch failed:", err.response?.data || err);
      toast.error("Failed to load orders");
    } finally {
      setLoadingOrders(false);
    }
  };

  const fetchAllUsers = async () => {
    setLoadingUsers(true);
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get("/api/admin/users", config);
      setUsers(res.data);
    } catch (err) {
      console.error("Users fetch failed:", err.response?.data || err);
      toast.error("Failed to load users");
    } finally {
      setLoadingUsers(false);
    }
  };

  // ---------- Handlers ----------
  const handleChange = (e) => {
    if (editingProduct) {
      setEditingProduct({ ...editingProduct, [e.target.name]: e.target.value });
    } else {
      setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.post("/api/admin/products", newProduct, config);
      setProducts((prev) => [res.data, ...prev]);
      setNewProduct({ name: "", price: "", description: "", image: "", category: "", stock: "" });
      toast.success("Product added");
    } catch (err) {
      console.error("Add product failed:", err.response?.data || err);
      toast.error(err.response?.data?.message || "Failed to add product");
    }
  };

  const handleEditProduct = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.put(`/api/admin/products/${editingProduct._id}`, editingProduct, config);
      setProducts((prev) => prev.map((p) => (p._id === res.data._id ? res.data : p)));
      setEditingProduct(null);
      toast.success("Product updated");
    } catch (err) {
      console.error("Update failed:", err.response?.data || err);
      toast.error(err.response?.data?.message || "Failed to update product");
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.delete(`/api/admin/products/${id}`, config);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      toast.success("Product deleted");
    } catch (err) {
      console.error("Delete failed:", err.response?.data || err);
      toast.error("Failed to delete product");
    }
  };

  const handleUpdateOrder = async (orderId, newStatus) => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.put(`/api/admin/orders/${orderId}`, { status: newStatus.toLowerCase() }, config);
      setOrders((prev) => prev.map((o) => (o._id === orderId ? res.data : o)));
      toast.success("Order updated");
    } catch (err) {
      console.error("Update order failed:", err.response?.data || err);
      toast.error(err.response?.data?.message || "Failed to update order");
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (!window.confirm("Delete this order?")) return;
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.delete(`/api/admin/orders/${orderId}`, config);
      setOrders((prev) => prev.filter((o) => o._id !== orderId));
      toast.success("Order deleted");
    } catch (err) {
      console.error("Delete order failed:", err.response?.data || err);
      toast.error("Failed to delete order");
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.delete(`/api/admin/users/${userId}`, config);
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      toast.success("User deleted");
    } catch (err) {
      console.error("Delete user failed:", err.response?.data || err);
      toast.error("Failed to delete user");
    }
  };

  const handleMakeAdmin = async (userId, isAdmin) => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.put(`/api/admin/users/${userId}/role`, { isAdmin }, config);
      setUsers((prev) => prev.map((u) => (u._id === userId ? res.data.user : u)));
      toast.success("User role updated");
    } catch (err) {
      console.error("Update role failed:", err.response?.data || err);
      toast.error("Failed to update role");
    }
  };

  // ---------- UI Helpers ----------
  const openPreview = (url) => setPreviewImage(url);
  const closePreview = () => setPreviewImage(null);

  // Small helper to format currency
  const formatN = (n) => (typeof n === "number" ? `₦${n.toLocaleString()}` : n);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <Toaster position="top-center" />

      <h1 className="text-3xl font-bold mb-6 text-center">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-6">
        {["products", "orders", "users"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg font-medium ${
              activeTab === tab ? "bg-black text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* ========== PRODUCTS TAB ========== */}
      {activeTab === "products" && (
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Add / Edit product */}
            <div className="border p-4 rounded-lg">
              <h2 className="text-xl font-semibold mb-3">{editingProduct ? "Edit Product" : "Add New Product"}</h2>

              <form onSubmit={editingProduct ? handleEditProduct : handleAddProduct} className="grid grid-cols-1 gap-3">
                <input name="name" value={editingProduct ? editingProduct.name : newProduct.name} onChange={handleChange} placeholder="Name" className="border p-2 rounded" required />
                <input name="price" type="number" value={editingProduct ? editingProduct.price : newProduct.price} onChange={handleChange} placeholder="Price" className="border p-2 rounded" required />
                <input name="category" value={editingProduct ? editingProduct.category : newProduct.category} onChange={handleChange} placeholder="Category" className="border p-2 rounded" required />
                <input name="stock" type="number" value={editingProduct ? editingProduct.stock : newProduct.stock} onChange={handleChange} placeholder="Stock" className="border p-2 rounded" required />
                <input name="image" value={editingProduct ? editingProduct.image : newProduct.image} onChange={handleChange} placeholder="Image URL" className="border p-2 rounded" required />
                <textarea name="description" value={editingProduct ? editingProduct.description : newProduct.description} onChange={handleChange} placeholder="Description" className="border p-2 rounded" required />

                <div className="flex gap-2">
                  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
                    {editingProduct ? "Save Changes" : "Add Product"}
                  </button>
                  {editingProduct && (
                    <button type="button" onClick={() => setEditingProduct(null)} className="bg-gray-300 px-4 py-2 rounded">
                      Cancel
                    </button>
                  )}
                  {!editingProduct && (
                    <button type="button" onClick={() => { setNewProduct({ name: "", price: "", description: "", image: "", category: "", stock: "" }); toast("Cleared"); }} className="bg-gray-200 px-4 py-2 rounded">
                      Clear
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Products list */}
            <div className="border p-4 rounded-lg">
              <h2 className="text-xl font-semibold mb-3">Products {loadingProducts && <span className="text-sm text-gray-500 ml-2">loading...</span>}</h2>

              {loadingProducts ? (
                <p className="text-gray-500">Loading products...</p>
              ) : products.length === 0 ? (
                <p className="text-gray-500">No products found</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {products.map((p) => (
                    <div key={p._id} className="bg-white p-3 rounded-lg shadow-sm flex flex-col">
                      <img src={p.image} alt={p.name} className="w-full h-36 object-cover rounded cursor-pointer" onClick={() => openPreview(p.image)} />
                      <div className="mt-2 flex-1">
                        <h3 className="font-semibold">{p.name}</h3>
                        <p className="text-sm text-gray-600">{formatN(p.price)}</p>
                        <p className="text-xs text-gray-500">Stock: {p.stock}</p>
                      </div>
                      <div className="mt-2 flex gap-2">
                        <button onClick={() => setEditingProduct(p)} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
                        <button onClick={() => handleDeleteProduct(p._id)} className="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ========== ORDERS TAB ========== */}
      {activeTab === "orders" && (
        <section>
          <h2 className="text-xl font-semibold mb-3">Orders {loadingOrders && <span className="text-sm text-gray-500 ml-2">loading...</span>}</h2>

          {loadingOrders ? (
            <p className="text-gray-500">Loading orders...</p>
          ) : orders.length === 0 ? (
            <p className="text-gray-500">No orders found</p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="border p-4 rounded-lg">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <p className="font-bold">Order #{order._id}</p>
                      <p className="text-sm text-gray-600">Customer: {order.customer?.name} ({order.customer?.email})</p>
                      <p className="text-sm text-gray-600">Total: {formatN(order.total)}</p>
                      <p className="text-xs text-gray-500">Created: {new Date(order.createdAt).toLocaleString()}</p>
                    </div>

                    <div className="flex items-center gap-2 mt-2 sm:mt-0">
                      <span className="mr-1">Status:</span>
                      <span className={`px-2 py-1 rounded text-white text-sm ${order.status === "pending" ? "bg-red-500" : order.status === "processing" ? "bg-indigo-600" : order.status === "paid" ? "bg-green-600" : order.status === "shipped" ? "bg-yellow-500" : order.status === "delivered" ? "bg-green-700" : "bg-gray-500"}`}>
                        {order.status}
                      </span>

                     <select
  value={order.status}
  onChange={(e) => handleUpdateOrder(order._id, e.target.value)}
  className="border p-1 rounded ml-2"
>
  <option value="pending" style={{ backgroundColor: "#FDE68A", color: "#92400E" }}>
    Pending
  </option>

  <option value="processing" style={{ backgroundColor: "#BFDBFE", color: "#1D4ED8" }}>
    Processing
  </option>

  <option value="paid" style={{ backgroundColor: "#BBF7D0", color: "#166534" }}>
    Paid
  </option>

  <option value="shipped" style={{ backgroundColor: "#E9D5FF", color: "#6B21A8" }}>
    Shipped
  </option>

  <option value="delivered" style={{ backgroundColor: "#CCFBEF", color: "#065F46" }}>
    Delivered
  </option>

  <option value="cancelled" style={{ backgroundColor: "#FECACA", color: "#991B1B" }}>
    Cancelled
  </option>
</select>

                        
                      <button onClick={() => handleDeleteOrder(order._id)} className="ml-4 bg-red-600 text-white px-3 py-1 rounded">Delete</button>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {order.items?.map((it) => (
                      <div key={it._id} className="flex gap-3 items-center">
                        <img src={it.image} alt={it.name} className="w-16 h-16 object-cover rounded" onClick={() => openPreview(it.image)} />
                        <div>
                          <p className="font-medium">{it.name}</p>
                          <p className="text-sm text-gray-600">{it.quantity} x {formatN(it.price)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ========== USERS TAB ========== */}
      {activeTab === "users" && (
        <section>
          <h2 className="text-xl font-semibold mb-3">Users {loadingUsers && <span className="text-sm text-gray-500 ml-2">loading...</span>}</h2>

          {loadingUsers ? (
            <p className="text-gray-500">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="text-gray-500">No users found</p>
          ) : (
            <div className="space-y-3">
              {users.map((u) => (
                <div key={u._id} className="border p-3 rounded flex items-center gap-3">
                  <div className="flex-1">
                    <p className="font-medium">{u.name} <span className="text-xs text-gray-500">({u.email})</span></p>
                    <p className="text-xs text-gray-500">Role: {u.isAdmin ? "Admin" : "User"}</p>
                  </div>

                  {!u.isAdmin ? (
                    <button onClick={() => handleMakeAdmin(u._id, true)} className="bg-blue-600 text-white px-3 py-1 rounded">Make Admin</button>
                  ) : (
                    <button onClick={() => handleMakeAdmin(u._id, false)} className="bg-yellow-600 text-white px-3 py-1 rounded">Remove Admin</button>
                  )}

                  {!u.isAdmin && <button onClick={() => handleDeleteUser(u._id)} className="bg-red-600 text-white px-3 py-1 rounded ml-2">Delete</button>}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Image preview modal */}
      {previewImage && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="relative max-w-3xl w-full">
            <button onClick={closePreview} className="absolute right-2 top-2 text-white p-2 rounded-full bg-black/40">
              <FaTimes />
            </button>
            <img src={previewImage} alt="preview" className="w-full h-auto rounded shadow-lg" />
          </div>
        </div>
      )}
    </div>
  );
}
