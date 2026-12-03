import { useEffect, useState } from 'react';
import api from '../api';

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', stock: '', category: '' });

  const fetchOrders = () => api.get('/orders').then((res) => setOrders(res.data));

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    await api.post('/products', { ...form, price: Number(form.price), stock: Number(form.stock) });
    alert('Product added!');
    setForm({ name: '', description: '', price: '', stock: '', category: '' });
  };

  const handleStatusChange = async (orderId, status) => {
    await api.patch(`/orders/${orderId}/status`, { status });
    fetchOrders();
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <h2>Add New Product</h2>
      <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', maxWidth: '400px', gap: '8px' }}>
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
        <input type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
        <input type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
        <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
        <button type="submit">Create Product</button>
      </form>

      <h2 style={{ marginTop: '32px' }}>Manage Orders</h2>
      {orders.map((order) => (
        <div key={order._id} style={{ border: '1px solid #ddd', padding: '12px', marginBottom: '10px' }}>
          <p>Order #{order._id.slice(-6)} — ₹{order.totalAmount}</p>
          <select value={order.status} onChange={(e) => handleStatusChange(order._id, e.target.value)}>
            {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
}