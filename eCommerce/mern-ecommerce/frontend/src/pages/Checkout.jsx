import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import { useCart } from '../context/CartContext.jsx';

const Checkout = () => {
  const { cartItems, itemsPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Simple flat-rate shipping/tax logic for this revision project —
  // in a real store these would come from a rates API.
  const shippingPrice = itemsPrice > 100 ? 0 : 9.99;
  const taxPrice = Number((0.08 * itemsPrice).toFixed(2));
  const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2));

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const { data } = await api.post('/orders', {
        orderItems: cartItems,
        shippingAddress: { address, city, postalCode, country },
        paymentMethod,
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice,
      });

      clearCart();
      navigate(`/orders/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place order');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="mb-6 font-display text-3xl font-semibold text-ink">Checkout</h1>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <form onSubmit={handlePlaceOrder} className="flex flex-col gap-4">
          {error && <p className="font-body text-sm text-brass">{error}</p>}

          <h2 className="font-display text-lg font-semibold text-ink">Shipping</h2>
          <input
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
            className="rounded-md border border-mist bg-white px-3 py-2 font-body text-sm"
          />
          <input
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
            className="rounded-md border border-mist bg-white px-3 py-2 font-body text-sm"
          />
          <input
            placeholder="Postal code"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            required
            className="rounded-md border border-mist bg-white px-3 py-2 font-body text-sm"
          />
          <input
            placeholder="Country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
            className="rounded-md border border-mist bg-white px-3 py-2 font-body text-sm"
          />

          <h2 className="mt-4 font-display text-lg font-semibold text-ink">Payment</h2>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="rounded-md border border-mist bg-white px-3 py-2 font-body text-sm"
          >
            <option>Cash on Delivery</option>
            <option>Card (mock)</option>
            <option>PayPal (mock)</option>
          </select>

          <button
            type="submit"
            disabled={submitting || cartItems.length === 0}
            className="mt-4 rounded-md bg-teal px-4 py-2.5 font-body text-sm font-medium text-paper hover:bg-teal/90 disabled:opacity-50"
          >
            {submitting ? 'Placing order…' : 'Place order'}
          </button>
        </form>

        <div className="rounded-md border border-mist bg-white p-5">
          <h2 className="mb-4 font-display text-lg font-semibold text-ink">Order summary</h2>
          <ul className="flex flex-col gap-2 border-b border-mist pb-4 font-body text-sm text-ink/70">
            {cartItems.map((item) => (
              <li key={item.product} className="flex justify-between">
                <span>
                  {item.name} × {item.qty}
                </span>
                <span>${(item.price * item.qty).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-1 font-body text-sm text-ink/70">
            <div className="flex justify-between">
              <span>Items</span>
              <span>${itemsPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{shippingPrice === 0 ? 'Free' : `$${shippingPrice.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>${taxPrice.toFixed(2)}</span>
            </div>
            <div className="mt-2 flex justify-between border-t border-mist pt-2 font-display text-base font-semibold text-ink">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
