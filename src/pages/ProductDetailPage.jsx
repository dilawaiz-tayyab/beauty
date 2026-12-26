import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Heart,
  Star,
  Plus,
  Minus,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RotateCcw,
  Check,
  ChevronDown,
} from 'lucide-react';
import { PRODUCTS, formatPrice } from '../data/storeData.js';
import { useStore } from '../context/StoreContext.jsx';
import ProductCard from '../components/ProductCard.jsx';
import SafeImage from '../components/SafeImage.jsx';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const { addToCart, toggleWishlist, isInWishlist, setIsCartOpen } = useStore();

  const [selectedVariant, setSelectedVariant] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [openSection, setOpenSection] = useState('ingredients');

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants?.[0] || 'Standard');
      setQuantity(1);
      setOpenSection('ingredients');
    }
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-serif text-[36px] text-[#2E1E22]">Product Not Found</h1>
        <p className="mt-3 text-[15px] text-[#6B5359]">
          This beauty essential may have moved or sold out.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-block bg-[#965560] px-8 py-3 text-[12px] font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#7E434D]"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);

  const handleAddAndOpen = () => {
    addToCart(product, quantity, selectedVariant);
    setIsCartOpen(true);
  };

  return (
    <div className="bg-[#FDFBF9]">
      {/* Breadcrumb */}
      <div className="border-b border-[#EFE3DF] bg-[#FAF4F1]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-[12px] text-[#8A7077] sm:px-6 lg:px-8">
          <Link to="/" className="hover:text-[#965560]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to={`/categories/${product.category}`} className="hover:text-[#965560]">
            {product.categoryLabel}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-[#2E1E22]">{product.name}</span>
        </div>
      </div>

      {/* Main PDP Split */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-6">
            <div className="sticky top-28 border border-[#E8D7D2] bg-[#F8F0EC]">
              <div className="relative aspect-square overflow-hidden">
                <SafeImage
                  src={product.image}
                  alt={product.name}
                  loading="eager"
                  objectPosition={product.imagePosition}
                  className="h-full w-full object-cover"
                />
                {product.tag && (
                  <span className="absolute left-4 top-4 bg-[#FDFBF9]/95 px-3 py-1 text-[11px] font-semibold tracking-[0.1em] text-[#7E434D] uppercase">
                    {product.tag}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Purchase Module */}
          <div className="lg:col-span-6">
            <p className="text-[12px] font-semibold tracking-[0.18em] text-[#965560] uppercase">
              {product.categoryLabel}
            </p>
            <h1 className="mt-2 font-serif text-[34px] font-medium leading-tight text-[#2E1E22] sm:text-[42px]">
              {product.name}
            </h1>

            {/* Rating & Reviews */}
            <div className="mt-3 flex items-center gap-2.5">
              <div className="flex items-center gap-0.5 text-[#C48A5E]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className={`h-4 w-4 ${
                      index < Math.round(product.rating)
                        ? 'fill-[#C48A5E] text-[#C48A5E]'
                        : 'text-[#DEC9BF]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[13.5px] tabular-nums text-[#6B5359]">
                {product.rating.toFixed(1)} · {product.reviewCount} verified reviews
              </span>
            </div>

            {/* Price */}
            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-[26px] font-semibold tabular-nums text-[#2E1E22]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-[16px] tabular-nums text-[#9B8288] line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              {product.originalPrice && (
                <span className="text-[12.5px] font-semibold text-[#965560]">
                  Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
                </span>
              )}
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-[#5C454B]">
              {product.description}
            </p>

            {/* Stock & Skin Type */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#EFE3DF] py-3.5 text-[13px] text-[#5C454B]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#3A282D]">
                <Check className="h-4 w-4 text-[#965560]" />
                {product.stockLabel}
              </span>
              <span>
                Best for: <strong className="font-medium text-[#2E1E22]">{product.skinTypes}</strong>
              </span>
            </div>

            {/* Variant Selector */}
            {product.variants && product.variants.length > 0 && (
              <div className="mt-6">
                <p className="text-[12px] font-semibold tracking-[0.12em] text-[#2E1E22] uppercase">
                  Select Option:{' '}
                  <span className="font-normal tracking-normal text-[#6B5359]">
                    {selectedVariant}
                  </span>
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {product.variants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`border px-4 py-2 text-[13px] font-medium transition-colors ${
                        selectedVariant === variant
                          ? 'border-[#965560] bg-[#965560] text-white'
                          : 'border-[#DFCCC6] bg-white text-[#3A282D] hover:border-[#965560]'
                      }`}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Action Buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <div className="flex h-12 w-full items-center justify-between border border-[#DFCCC6] bg-white sm:w-32">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-10 items-center justify-center text-[#3A282D] hover:bg-[#F8F0EC]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-[14px] font-semibold tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-full w-10 items-center justify-center text-[#3A282D] hover:bg-[#F8F0EC]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddAndOpen}
                className="flex h-12 flex-1 items-center justify-center gap-2 bg-[#965560] px-6 text-[12px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#7E434D]"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart — {formatPrice(product.price * quantity)}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className={`flex h-12 w-full items-center justify-center border transition-colors sm:w-12 ${
                  wishlisted
                    ? 'border-[#965560] bg-[#F8ECF0] text-[#965560]'
                    : 'border-[#DFCCC6] bg-white text-[#4A353B] hover:border-[#965560] hover:text-[#965560]'
                }`}
              >
                <Heart className={`h-5 w-5 ${wishlisted ? 'fill-[#965560]' : ''}`} />
              </button>
            </div>

            {/* Trust Micro-strip */}
            <div className="mt-7 grid grid-cols-3 gap-3 border border-[#EFE3DF] bg-[#FAF4F1] p-4 text-center">
              <div className="flex flex-col items-center">
                <Truck className="h-4 w-4 text-[#965560]" />
                <span className="mt-1.5 text-[11.5px] font-medium text-[#3A282D]">
                  Free over Rs. 999
                </span>
              </div>
              <div className="flex flex-col items-center">
                <RotateCcw className="h-4 w-4 text-[#965560]" />
                <span className="mt-1.5 text-[11.5px] font-medium text-[#3A282D]">
                  15-Day Returns
                </span>
              </div>
              <div className="flex flex-col items-center">
                <ShieldCheck className="h-4 w-4 text-[#965560]" />
                <span className="mt-1.5 text-[11.5px] font-medium text-[#3A282D]">
                  Dermatologist Tested
                </span>
              </div>
            </div>

            {/* Details Accordions */}
            <div className="mt-8 divide-y divide-[#E8D7D2] border-y border-[#E8D7D2]">
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenSection((prev) => (prev === 'ingredients' ? '' : 'ingredients'))
                  }
                  className="flex w-full items-center justify-between py-4 text-left text-[13.5px] font-semibold tracking-[0.06em] text-[#2E1E22] uppercase"
                >
                  Key Ingredients
                  <ChevronDown
                    className={`h-4 w-4 text-[#965560] transition-transform ${
                      openSection === 'ingredients' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSection === 'ingredients' && (
                  <ul className="space-y-2 pb-4 text-[14px] text-[#5C454B]">
                    {product.keyIngredients.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#965560]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection((prev) => (prev === 'usage' ? '' : 'usage'))}
                  className="flex w-full items-center justify-between py-4 text-left text-[13.5px] font-semibold tracking-[0.06em] text-[#2E1E22] uppercase"
                >
                  How to Use
                  <ChevronDown
                    className={`h-4 w-4 text-[#965560] transition-transform ${
                      openSection === 'usage' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSection === 'usage' && (
                  <p className="pb-4 text-[14px] leading-relaxed text-[#5C454B]">
                    {product.howToUse}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection((prev) => (prev === 'shipping' ? '' : 'shipping'))}
                  className="flex w-full items-center justify-between py-4 text-left text-[13.5px] font-semibold tracking-[0.06em] text-[#2E1E22] uppercase"
                >
                  Shipping &amp; Returns
                  <ChevronDown
                    className={`h-4 w-4 text-[#965560] transition-transform ${
                      openSection === 'shipping' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSection === 'shipping' && (
                  <p className="pb-4 text-[14px] leading-relaxed text-[#5C454B]">
                    Standard nationwide delivery arrives within 2–5 business days. Enjoy free
                    shipping on orders over Rs. 999 and hassle-free returns within 15 days.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="border-t border-[#EFE3DF] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-serif text-[32px] font-medium text-[#2E1E22]">
            You May Also Love
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
