import { useEffect, useState } from 'react';
import api from '../api';
import { useCart } from '../context/CartContext';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    api.get(`/products?search=${search}`).then((res) => setProducts(res.data));
  }, [search]);

  return (
    <div>
      <h1>Storefront</h1>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '20px' }}>
        {products.map((p) => (
          <div key={p._id} style={{ border: '1px solid #ddd', padding: '16px', borderRadius: '8px' }}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p><strong>₹{p.price}</strong> — Stock: {p.stock}</p>
            <button disabled={p.stock === 0} onClick={() => addToCart(p)}>
              {p.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}