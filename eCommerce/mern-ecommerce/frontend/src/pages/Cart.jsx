import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const Cart = () => {
  const { cartItems, removeFromCart, addToCart, itemsPrice } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  const handleQtyChange = (item, qty) => {
    // addToCart already contains "update if exists" logic, so we reuse
    // it here rather than writing a separate updateQty function.
    addToCart({ _id: item.product, name: item.name, image: item.image, price: item.price, countInStock: item.countInStock }, qty);
  };

  const handleCheckout = () => {
    navigate(userInfo ? '/checkout' : '/login?redirect=/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <p className="font-body text-ink/70">Your cart is empty.</p>
        <Link to="/" className="mt-4 inline-block font-body text-teal underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="mb-6 font-display text-3xl font-semibold text-ink">Your cart</h1>

      <ul className="flex flex-col gap-4">
        {cartItems.map((item) => (
          <li
            key={item.product}
            className="flex items-center gap-4 rounded-md border border-mist bg-white p-4"
          >
            <img src={item.image} alt={item.name} className="h-16 w-16 rounded object-cover" />
            <div className="flex-1">
              <Link to={`/product/${item.product}`} className="font-body font-medium text-ink hover:text-teal">
                {item.name}
              </Link>
              <p className="font-body text-sm text-ink/60">${item.price.toFixed(2)}</p>
            </div>
            <select
              value={item.qty}
              onChange={(e) => handleQtyChange(item, Number(e.target.value))}
              className="rounded-md border border-mist bg-white px-2 py-1 font-body text-sm"
            >
              {[...Array(item.countInStock || 10).keys()].map((x) => (
                <option key={x + 1} value={x + 1}>
                  {x + 1}
                </option>
              ))}
            </select>
            <button
              onClick={() => removeFromCart(item.product)}
              className="font-body text-sm text-brass hover:underline"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex items-center justify-between border-t border-mist pt-6">
        <span className="font-display text-xl font-semibold text-ink">
          Total: ${itemsPrice.toFixed(2)}
        </span>
        <button
          onClick={handleCheckout}
          className="rounded-md bg-teal px-6 py-2.5 font-body text-sm font-medium text-paper hover:bg-teal/90"
        >
          Proceed to checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
