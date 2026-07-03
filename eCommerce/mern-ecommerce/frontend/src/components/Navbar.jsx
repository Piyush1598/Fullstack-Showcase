import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

const Navbar = () => {
  const { userInfo, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-10 border-b border-mist bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-2xl font-semibold tracking-tight text-ink">
          Fieldstock
        </Link>

        <nav className="flex items-center gap-6 font-body text-sm">
          <Link to="/cart" className="relative text-ink hover:text-teal">
            Cart
            {cartCount > 0 && (
              <span className="absolute -right-3 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-brass text-[10px] font-semibold text-ink">
                {cartCount}
              </span>
            )}
          </Link>

          {userInfo ? (
            <>
              <Link to="/orders" className="text-ink hover:text-teal">
                Orders
              </Link>
              <span className="text-ink/60">Hi, {userInfo.name.split(' ')[0]}</span>
              <button
                onClick={handleLogout}
                className="rounded-md border border-ink/20 px-3 py-1.5 text-ink hover:border-teal hover:text-teal"
              >
                Log out
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-md bg-teal px-3 py-1.5 text-paper hover:bg-teal/90"
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
