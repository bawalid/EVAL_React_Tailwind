import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <article className="lux-card">
      <img src={product.image} alt={product.name} className="h-60 w-full object-cover" />

      <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-gold">
        {product.brand}
      </p>

      <h3 className="mt-2 font-display text-2xl text-ink">{product.name}</h3>

      <p className="mt-3 text-sm leading-6 text-graphite">{product.description}</p>

      <div className="mt-5 flex items-end justify-between gap-4">
        <p className="font-display text-2xl text-ink">{product.price.toLocaleString()} DT</p>

        <Link to={`/products/${product.id}`} className="lux-button-primary">
          Details
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
