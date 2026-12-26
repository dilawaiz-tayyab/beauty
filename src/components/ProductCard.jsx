import { Link } from 'react-router-dom';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { formatPrice } from '../data/storeData.js';
import { useStore } from '../context/StoreContext.jsx';
import SafeImage from './SafeImage.jsx';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);

  return (
    <article className="group flex h-full flex-col border border-[#E8D7D2] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgba(56,30,39,0.22)]">
      {/* Image Frame */}
      <div className="relative aspect-square overflow-hidden bg-[#F8F0EC]">
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <SafeImage
            src={product.image}
            alt={product.name}
            objectPosition={product.imagePosition}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={
            wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
          }
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition-colors duration-200 hover:bg-white ${
            wishlisted ? 'text-[#965560]' : 'text-[#5C454B] hover:text-[#965560]'
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-[#965560]' : ''}`} />
        </button>

        {/* Single subtle text tag when applicable */}
        {product.tag && (
          <span className="pointer-events-none absolute left-3 top-3 bg-[#FDFBF9]/95 px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.08em] text-[#7E434D] uppercase">
            {product.tag}
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[11px] font-medium tracking-[0.1em] text-[#8A7077] uppercase">
          {product.categoryLabel}
        </p>

        <Link to={`/product/${product.id}`} className="mt-1.5 block">
          <h3 className="font-sans text-[15px] font-semibold leading-snug text-[#2E1E22] transition-colors group-hover:text-[#965560]">
            {product.name}
          </h3>
        </Link>

        {/* Star Rating */}
        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5 text-[#C48A5E]" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`h-3.5 w-3.5 ${
                  index < Math.round(product.rating)
                    ? 'fill-[#C48A5E] text-[#C48A5E]'
                    : 'text-[#DEC9BF]'
                }`}
              />
            ))}
          </div>
          <span className="text-[12px] tabular-nums text-[#6B5359]">
            {product.rating.toFixed(1)} ({product.reviewCount})
          </span>
        </div>

        {/* Price Baseline */}
        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-[15.5px] font-semibold tabular-nums text-[#2E1E22]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-[12.5px] tabular-nums text-[#9B8288] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="mt-3.5 flex w-full items-center justify-center gap-2 border border-[#2E1E22] bg-[#FDFBF9] px-4 py-2.5 text-[11.5px] font-semibold tracking-[0.12em] text-[#2E1E22] uppercase transition-colors duration-200 hover:border-[#965560] hover:bg-[#965560] hover:text-white"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
