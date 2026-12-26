import { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS, CATEGORIES, formatPrice } from '../data/storeData.js';
import { useStore } from '../context/StoreContext.jsx';
import SafeImage from './SafeImage.jsx';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  const matches = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.categoryLabel.toLowerCase().includes(term) ||
        p.shortDescription.toLowerCase().includes(term)
    ).slice(0, 6);
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    setIsSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#2E1E22]/50 px-4 pt-16 backdrop-blur-[2px] sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search Velvetique Beauty"
      onClick={() => setIsSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl border border-[#E8D7D2] bg-[#FDFBF9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-b border-[#E8D7D2] px-5 py-4"
        >
          <Search className="h-5 w-5 shrink-0 text-[#965560]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search serums, cleansers, matte lipstick..."
            aria-label="Search products"
            className="w-full bg-transparent text-[15px] text-[#2E1E22] placeholder-[#9B8288] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#5C454B] hover:bg-[#F3E6E2]"
          >
            <X className="h-4 w-4" />
          </button>
        </form>

        <div className="p-5">
          {/* Quick Category Shortcuts */}
          <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-[#6B5359]">
            <span className="font-semibold tracking-[0.08em] text-[#2E1E22] uppercase">
              Popular:
            </span>
            {CATEGORIES.slice(0, 5).map((cat) => (
              <Link
                key={cat.slug}
                to={`/categories/${cat.slug}`}
                onClick={() => setIsSearchOpen(false)}
                className="underline decoration-[#DCC5BE] underline-offset-4 transition-colors hover:text-[#965560] hover:decoration-[#965560]"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <p className="mb-3 text-[11px] font-semibold tracking-[0.12em] text-[#8A7077] uppercase">
            {query.trim() ? `Results (${matches.length})` : 'Best Sellers'}
          </p>

          {matches.length === 0 ? (
            <p className="py-6 text-center text-[14px] text-[#6B5359]">
              No products matched “{query}”. Try searching for Niacinamide, Moisturizer, or Lipstick.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {matches.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  onClick={() => setIsSearchOpen(false)}
                  className="flex items-center gap-3.5 border border-[#EFE3DF] bg-white p-2.5 transition-colors hover:border-[#C9949B]"
                >
                  <div className="h-16 w-16 shrink-0 overflow-hidden bg-[#F8F0EC]">
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      objectPosition={product.imagePosition}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] tracking-[0.08em] text-[#8A7077] uppercase">
                      {product.categoryLabel}
                    </p>
                    <p className="truncate text-[13.5px] font-semibold text-[#2E1E22]">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-[13px] font-medium tabular-nums text-[#965560]">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {query.trim() && (
            <button
              type="button"
              onClick={handleSubmit}
              className="mt-4 flex w-full items-center justify-center gap-2 border border-[#2E1E22] py-2.5 text-[12px] font-semibold tracking-[0.12em] text-[#2E1E22] uppercase transition-colors hover:bg-[#2E1E22] hover:text-white"
            >
              View all results for “{query}”
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
