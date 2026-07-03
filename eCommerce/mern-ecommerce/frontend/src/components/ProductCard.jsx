import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <Link
      to={`/product/${product._id}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-mist bg-white transition hover:border-teal/50 hover:shadow-md"
    >
      <div className="aspect-square overflow-hidden bg-mist">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src =
              'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="100%25" height="100%25" fill="%23dfe3de"/></svg>';
          }}
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="font-body text-xs uppercase tracking-wide text-teal">
          {product.category}
        </span>
        <h3 className="font-display text-lg font-medium text-ink">{product.name}</h3>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-body text-base font-semibold text-ink">
            ${product.price.toFixed(2)}
          </span>
          <span className="font-body text-xs text-ink/60">
            {product.countInStock > 0 ? `${product.countInStock} in stock` : 'Out of stock'}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
