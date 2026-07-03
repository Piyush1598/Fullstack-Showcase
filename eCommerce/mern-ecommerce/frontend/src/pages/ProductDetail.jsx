import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { userInfo } = useAuth();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');

  // Review form state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  const fetchProduct = async () => {
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Product not found');
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError('');
    setReviewSubmitting(true);
    try {
      await api.post(`/products/${id}/reviews`, { rating, comment });
      setComment('');
      setRating(5);
      await fetchProduct(); // refresh to show the new review + updated average
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Could not submit review');
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (error) {
    return <p className="mx-auto max-w-5xl px-6 py-10 font-body text-brass">{error}</p>;
  }

  if (!product) {
    return <p className="mx-auto max-w-5xl px-6 py-10 font-body text-ink/60">Loading…</p>;
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-lg border border-mist bg-mist">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.src =
                'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="100%25" height="100%25" fill="%23dfe3de"/></svg>';
            }}
          />
        </div>

        <div className="flex flex-col gap-4">
          <span className="font-body text-xs uppercase tracking-wide text-teal">
            {product.category}
          </span>
          <h1 className="font-display text-3xl font-semibold text-ink">{product.name}</h1>
          <p className="font-body text-ink/70">{product.description}</p>
          <div className="font-body text-sm text-ink/60">
            {product.rating.toFixed(1)} ★ ({product.numReviews} reviews)
          </div>
          <div className="font-display text-2xl font-semibold text-ink">
            ${product.price.toFixed(2)}
          </div>

          {product.countInStock > 0 ? (
            <div className="flex items-center gap-3">
              <label className="font-body text-sm text-ink/70" htmlFor="qty">
                Qty
              </label>
              <select
                id="qty"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="rounded-md border border-mist bg-white px-3 py-2 font-body text-sm"
              >
                {[...Array(Math.min(product.countInStock, 10)).keys()].map((x) => (
                  <option key={x + 1} value={x + 1}>
                    {x + 1}
                  </option>
                ))}
              </select>
              <button
                onClick={handleAddToCart}
                className="rounded-md bg-teal px-5 py-2 font-body text-sm font-medium text-paper hover:bg-teal/90"
              >
                Add to cart
              </button>
            </div>
          ) : (
            <p className="font-body text-sm font-medium text-brass">Out of stock</p>
          )}
        </div>
      </div>

      <section className="mt-14 border-t border-mist pt-8">
        <h2 className="font-display text-xl font-semibold text-ink">Reviews</h2>

        {product.reviews.length === 0 && (
          <p className="mt-2 font-body text-ink/60">No reviews yet.</p>
        )}

        <ul className="mt-4 flex flex-col gap-4">
          {product.reviews.map((review) => (
            <li key={review._id} className="rounded-md border border-mist bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="font-body text-sm font-medium text-ink">{review.name}</span>
                <span className="font-body text-sm text-brass">{review.rating} ★</span>
              </div>
              <p className="mt-1 font-body text-sm text-ink/70">{review.comment}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 max-w-md">
          {userInfo ? (
            <form onSubmit={handleReviewSubmit} className="flex flex-col gap-3">
              <h3 className="font-body text-sm font-medium text-ink">Write a review</h3>
              {reviewError && <p className="font-body text-sm text-brass">{reviewError}</p>}
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="rounded-md border border-mist bg-white px-3 py-2 font-body text-sm"
              >
                <option value={5}>5 - Excellent</option>
                <option value={4}>4 - Good</option>
                <option value={3}>3 - Average</option>
                <option value={2}>2 - Poor</option>
                <option value={1}>1 - Terrible</option>
              </select>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
                rows={3}
                placeholder="Share your thoughts..."
                className="rounded-md border border-mist bg-white px-3 py-2 font-body text-sm"
              />
              <button
                type="submit"
                disabled={reviewSubmitting}
                className="self-start rounded-md bg-ink px-4 py-2 font-body text-sm text-paper hover:bg-ink/80 disabled:opacity-50"
              >
                {reviewSubmitting ? 'Submitting…' : 'Submit review'}
              </button>
            </form>
          ) : (
            <p className="font-body text-sm text-ink/60">
              Please <a href="/login" className="text-teal underline">sign in</a> to write a review.
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
