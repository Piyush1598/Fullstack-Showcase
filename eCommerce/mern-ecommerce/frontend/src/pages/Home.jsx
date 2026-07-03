import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios.js';
import ProductCard from '../components/ProductCard.jsx';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  // Re-runs whenever `keyword` changes (i.e. whenever the URL's
  // ?keyword= param changes) — this is the standard "fetch on mount
  // and on dependency change" pattern.
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get('/products', { params: { keyword } });
        setProducts(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [keyword]);

  const handleSearch = (e) => {
    e.preventDefault();
    const value = e.target.elements.search.value.trim();
    if (value) {
      setSearchParams({ keyword: value });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <section className="mb-10 flex flex-col gap-4 border-b border-mist pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-4xl font-semibold text-ink">Everyday carry, done well</h1>
          <p className="mt-2 max-w-md font-body text-ink/70">
            A small, considered catalog of desk and bag goods — nothing you don't need.
          </p>
        </div>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            name="search"
            type="text"
            defaultValue={keyword}
            placeholder="Search products..."
            className="w-56 rounded-md border border-mist bg-white px-3 py-2 font-body text-sm text-ink focus:border-teal"
          />
          <button
            type="submit"
            className="rounded-md bg-ink px-4 py-2 font-body text-sm text-paper hover:bg-ink/80"
          >
            Search
          </button>
        </form>
      </section>

      {loading && <p className="font-body text-ink/60">Loading products…</p>}
      {error && <p className="font-body text-brass">{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p className="font-body text-ink/60">No products match "{keyword}".</p>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
