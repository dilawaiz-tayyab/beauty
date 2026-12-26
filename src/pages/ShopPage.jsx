import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/storeData.js';
import ProductCard from '../components/ProductCard.jsx';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'all';
  const initialSort = searchParams.get('sort') || 'featured';
  const initialSale = searchParams.get('filter') === 'sale';
  const initialCollection = searchParams.get('collection') || '';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState(initialSort);
  const [onlySale, setOnlySale] = useState(initialSale);
  const [collection, setCollection] = useState(initialCollection);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    setCategory(searchParams.get('category') || 'all');
    setSortBy(searchParams.get('sort') || 'featured');
    setOnlySale(searchParams.get('filter') === 'sale');
    setCollection(searchParams.get('collection') || '');
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const term = query.trim().toLowerCase();
    let list = [...PRODUCTS];

    if (category !== 'all') {
      list = list.filter((p) => p.category === category);
    }

    if (collection) {
      list = list.filter((p) => p.collection === collection);
    }

    if (onlySale) {
      list = list.filter((p) => p.onSale);
    }

    if (term) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.categoryLabel.toLowerCase().includes(term) ||
          p.shortDescription.toLowerCase().includes(term)
      );
    }

    switch (sortBy) {
      case 'price-low':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'best-sellers':
        list.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller) || b.reviewCount - a.reviewCount);
        break;
      default:
        break;
    }

    return list;
  }, [query, category, collection, onlySale, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setCategory('all');
    setSortBy('featured');
    setOnlySale(false);
    setCollection('');
    setSearchParams({});
  };

  const pageHeading = collection
    ? collection
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')
    : onlySale
    ? 'Limited Time Sale'
    : sortBy === 'best-sellers'
    ? 'Best Sellers'
    : 'Shop All Beauty';

  return (
    <div className="bg-[#FDFBF9]">
      {/* Page Banner */}
      <section className="border-b border-[#ECE0DC] bg-[#F8F0EC]">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8 lg:py-16">
          <p className="text-[11.5px] font-semibold tracking-[0.22em] text-[#965560] uppercase">
            Velvetique Collection
          </p>
          <h1 className="mt-2 font-serif text-[36px] font-medium text-[#2E1E22] sm:text-[46px]">
            {pageHeading}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[14.5px] text-[#6B5359]">
            Clean, dermatologist-tested skincare and soft-focus cosmetics crafted for daily radiance.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Filter & Search Toolbar */}
        <div className="flex flex-col gap-5 border-b border-[#ECE0DC] pb-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search input */}
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B8288]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products by name or benefit..."
                aria-label="Search products"
                className="w-full border border-[#DFCCC6] bg-white py-2.5 pl-10 pr-9 text-[13.5px] text-[#2E1E22] placeholder-[#9B8288] focus:border-[#965560] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#8A7077] hover:text-[#2E1E22]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Sort & Sale Filter */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setOnlySale((prev) => !prev)}
                className={`border px-4 py-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                  onlySale
                    ? 'border-[#965560] bg-[#965560] text-white'
                    : 'border-[#DFCCC6] bg-white text-[#4A353B] hover:border-[#965560]'
                }`}
              >
                On Sale Only
              </button>

              <div className="flex items-center gap-2 border border-[#DFCCC6] bg-white px-3 py-2">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#965560]" />
                <label htmlFor="sort-select" className="sr-only">
                  Sort products
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-[13px] font-medium text-[#2E1E22] focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="best-sellers">Sort: Best Sellers</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setCollection('');
              }}
              className={`shrink-0 whitespace-nowrap border px-4 py-1.5 text-[12.5px] font-medium transition-colors ${
                category === 'all' && !collection
                  ? 'border-[#2E1E22] bg-[#2E1E22] text-white'
                  : 'border-[#E5D5D0] bg-white text-[#4A353B] hover:border-[#965560]'
              }`}
            >
              All Products
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setCategory(cat.slug);
                  setCollection('');
                }}
                className={`shrink-0 whitespace-nowrap border px-4 py-1.5 text-[12.5px] font-medium transition-colors ${
                  category === cat.slug
                    ? 'border-[#2E1E22] bg-[#2E1E22] text-white'
                    : 'border-[#E5D5D0] bg-white text-[#4A353B] hover:border-[#965560]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Result Count */}
        <div className="mt-6 flex items-center justify-between text-[13px] text-[#6B5359]">
          <p className="tabular-nums">
            Showing <strong className="text-[#2E1E22]">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
          {(category !== 'all' || onlySale || query || collection) && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-medium text-[#965560] underline underline-offset-4 hover:text-[#7E434D]"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="my-16 border border-[#E8D7D2] bg-white px-6 py-16 text-center">
            <h2 className="font-serif text-[28px] font-medium text-[#2E1E22]">
              No matching products found
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[14px] text-[#6B5359]">
              Try adjusting your search keywords or clearing your active category filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 bg-[#965560] px-7 py-3 text-[12px] font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#7E434D]"
            >
              View All Products
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
