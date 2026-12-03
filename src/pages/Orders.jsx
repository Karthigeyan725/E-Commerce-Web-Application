import { useEffect, useState } from 'react';
import api from '../api';

const STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/orders/my-orders').then((res) => setOrders(res.data));
  }, []);

  return (
    <div>
      <h1>My Orders</h1>
      {orders.map((order) => {
        const currentStep = STEPS.indexOf(order.status);
        return (
          <div key={order._id} style={{ border: '1px solid #ccc', padding: '16px', marginBottom: '16px' }}>
            <p><strong>Order #{order._id.slice(-6)}</strong> — Total: ₹{order.totalAmount}</p>
            <p>Status: <strong>{order.status}</strong></p>

            {/* Progress Bar */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              {STEPS.map((step, idx) => (
                <span
                  key={step}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '4px',
                    background: idx <= currentStep ? '#22c55e' : '#e5e7eb',
                    color: idx <= currentStep ? '#fff' : '#333',
                  }}
                >
                  {step}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}