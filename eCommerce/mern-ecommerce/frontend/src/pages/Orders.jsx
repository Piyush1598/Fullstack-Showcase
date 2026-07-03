import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios.js';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/myorders');
        setOrders(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <p className="mx-auto max-w-3xl px-6 py-10 font-body text-ink/60">Loading…</p>;
  if (error) return <p className="mx-auto max-w-3xl px-6 py-10 font-body text-brass">{error}</p>;

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="mb-6 font-display text-3xl font-semibold text-ink">Your orders</h1>

      {orders.length === 0 ? (
        <p className="font-body text-ink/60">You haven't placed any orders yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {orders.map((order) => (
            <li key={order._id}>
              <Link
                to={`/orders/${order._id}`}
                className="flex items-center justify-between rounded-md border border-mist bg-white p-4 hover:border-teal/50"
              >
                <div>
                  <p className="font-body text-sm font-medium text-ink">Order #{order._id.slice(-8)}</p>
                  <p className="font-body text-xs text-ink/60">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-4 font-body text-sm">
                  <span className="text-ink">${order.totalPrice.toFixed(2)}</span>
                  <span className={order.isPaid ? 'text-teal' : 'text-brass'}>
                    {order.isPaid ? 'Paid' : 'Unpaid'}
                  </span>
                  <span className={order.isDelivered ? 'text-teal' : 'text-ink/50'}>
                    {order.isDelivered ? 'Delivered' : 'In transit'}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Orders;
