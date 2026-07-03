import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios.js';

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  const [paying, setPaying] = useState(false);

  const fetchOrder = async () => {
    try {
      const { data } = await api.get(`/orders/${id}`);
      setOrder(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Order not found');
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const handlePay = async () => {
    setPaying(true);
    try {
      // Real integrations (Stripe, PayPal) would confirm payment first,
      // then call this endpoint from a webhook. We call it directly
      // here since this is a mock payment flow for revision purposes.
      await api.put(`/orders/${id}/pay`);
      await fetchOrder();
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed');
    } finally {
      setPaying(false);
    }
  };

  if (error) return <p className="mx-auto max-w-3xl px-6 py-10 font-body text-brass">{error}</p>;
  if (!order) return <p className="mx-auto max-w-3xl px-6 py-10 font-body text-ink/60">Loading…</p>;

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="mb-6 font-display text-3xl font-semibold text-ink">
        Order #{order._id.slice(-8)}
      </h1>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Shipping</h2>
            <p className="font-body text-sm text-ink/70">
              {order.shippingAddress.address}, {order.shippingAddress.city}{' '}
              {order.shippingAddress.postalCode}, {order.shippingAddress.country}
            </p>
            <p className="mt-1 font-body text-sm">
              Status:{' '}
              <span className={order.isDelivered ? 'text-teal' : 'text-brass'}>
                {order.isDelivered ? `Delivered ${new Date(order.deliveredAt).toLocaleDateString()}` : 'Not yet delivered'}
              </span>
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Payment</h2>
            <p className="font-body text-sm text-ink/70">{order.paymentMethod}</p>
            <p className="mt-1 font-body text-sm">
              Status:{' '}
              <span className={order.isPaid ? 'text-teal' : 'text-brass'}>
                {order.isPaid ? `Paid ${new Date(order.paidAt).toLocaleDateString()}` : 'Not yet paid'}
              </span>
            </p>
            {!order.isPaid && (
              <button
                onClick={handlePay}
                disabled={paying}
                className="mt-3 rounded-md bg-teal px-4 py-2 font-body text-sm font-medium text-paper hover:bg-teal/90 disabled:opacity-50"
              >
                {paying ? 'Processing…' : 'Mark as paid (mock payment)'}
              </button>
            )}
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-ink">Items</h2>
            <ul className="mt-2 flex flex-col gap-2 font-body text-sm text-ink/70">
              {order.orderItems.map((item) => (
                <li key={item.product} className="flex justify-between">
                  <span>
                    {item.name} × {item.qty}
                  </span>
                  <span>${(item.price * item.qty).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="h-fit rounded-md border border-mist bg-white p-5">
          <h2 className="mb-4 font-display text-lg font-semibold text-ink">Summary</h2>
          <div className="flex flex-col gap-1 font-body text-sm text-ink/70">
            <div className="flex justify-between">
              <span>Items</span>
              <span>${order.itemsPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>${order.shippingPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>${order.taxPrice.toFixed(2)}</span>
            </div>
            <div className="mt-2 flex justify-between border-t border-mist pt-2 font-display text-base font-semibold text-ink">
              <span>Total</span>
              <span>${order.totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
