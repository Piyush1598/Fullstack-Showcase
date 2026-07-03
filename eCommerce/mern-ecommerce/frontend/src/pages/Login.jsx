import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate(redirect);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-sm px-6 py-16">
      <h1 className="mb-6 font-display text-3xl font-semibold text-ink">Sign in</h1>

      {error && <p className="mb-4 font-body text-sm text-brass">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="mb-1 block font-body text-sm text-ink/70">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-md border border-mist bg-white px-3 py-2 font-body text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block font-body text-sm text-ink/70">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-md border border-mist bg-white px-3 py-2 font-body text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="mt-2 rounded-md bg-teal px-4 py-2.5 font-body text-sm font-medium text-paper hover:bg-teal/90 disabled:opacity-50"
        >
          {submitting ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <p className="mt-6 font-body text-sm text-ink/60">
        New here?{' '}
        <Link to={`/register?redirect=${redirect}`} className="text-teal underline">
          Create an account
        </Link>
      </p>

      <p className="mt-4 font-body text-xs text-ink/40">
        Seeded admin login: admin@example.com / admin123
      </p>
    </div>
  );
};

export default Login;
