import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setSubmitting(true);
    try {
      await register(name, email, password);
      navigate(redirect);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-sm px-6 py-16">
      <h1 className="mb-6 font-display text-3xl font-semibold text-ink">Create account</h1>

      {error && <p className="mb-4 font-body text-sm text-brass">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="mb-1 block font-body text-sm text-ink/70">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-md border border-mist bg-white px-3 py-2 font-body text-sm"
          />
        </div>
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
            minLength={6}
            className="w-full rounded-md border border-mist bg-white px-3 py-2 font-body text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block font-body text-sm text-ink/70">Confirm password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="w-full rounded-md border border-mist bg-white px-3 py-2 font-body text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="mt-2 rounded-md bg-teal px-4 py-2.5 font-body text-sm font-medium text-paper hover:bg-teal/90 disabled:opacity-50"
        >
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 font-body text-sm text-ink/60">
        Already have an account?{' '}
        <Link to={`/login?redirect=${redirect}`} className="text-teal underline">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default Register;
