import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, clearCart, total } = useCart();
  const [address, setAddress] = useState('');
  const navigate = useNavigate();

  const handleCheckout = async (e) => {
    e.preventDefault();
    try {
      const items = cart.map((item) => ({
        productId: item._id,
        quantity: item.quantity,
      }));
      await api.post('/orders', { items, shippingAddress: address });
      clearCart();
      navigate('/orders');
    } catch (err) {
      alert(err.response?.data?.message || 'Checkout failed');
    }
  };

  if (cart.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div>
      <h1>Your Cart</h1>
      {cart.map((item) => (
        <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span>{item.name} (x{item.quantity}) — ₹{item.price * item.quantity}</span>
          <button onClick={() => removeFromCart(item._id)}>Remove</button>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>

      <form onSubmit={handleCheckout}>
        <textarea
          required
          placeholder="Enter shipping address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <br />
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}