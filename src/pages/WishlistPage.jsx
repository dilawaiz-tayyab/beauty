import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { PRODUCTS, formatPrice } from '../data/storeData.js';
import { useStore } from '../context/StoreContext.jsx';
import SafeImage from '../components/SafeImage.jsx';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-[#FDFBF9]">
      <section className="border-b border-[#ECE0DC] bg-[#F8F0EC]">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8">
          <h1 className="font-serif text-[38px] font-medium text-[#2E1E22] sm:text-[46px]">
            Your Wishlist
          </h1>
          <p className="mt-2 text-[14px] text-[#6B5359]">
            Save your favorite formulas and return to them whenever your shelf needs a refill.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {savedProducts.length === 0 ? (
          <div className="border border-[#E8D7D2] bg-white px-6 py-20 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F8F0EC] text-[#965560]">
              <Heart className="h-7 w-7 stroke-[1.5]" />
            </div>
            <h2 className="mt-5 font-serif text-[30px] font-medium text-[#2E1E22]">
              No saved favorites yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[14.5px] text-[#6B5359]">
              Tap the heart icon on any product to build your personal Velvetique beauty edit.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-block bg-[#965560] px-8 py-3.5 text-[12px] font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#7E434D]"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {savedProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col border border-[#E8D7D2] bg-white"
              >
                <div className="relative aspect-square overflow-hidden bg-[#F8F0EC]">
                  <Link to={`/product/${product.id}`} className="block h-full w-full">
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      objectPosition={product.imagePosition}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#6B5359] shadow-sm hover:text-[#965560]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="text-[11px] font-medium tracking-[0.1em] text-[#8A7077] uppercase">
                    {product.categoryLabel}
                  </p>
                  <Link
                    to={`/product/${product.id}`}
                    className="mt-1 font-sans text-[15px] font-semibold text-[#2E1E22] hover:text-[#965560]"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-2 text-[15px] font-semibold tabular-nums text-[#2E1E22]">
                    {formatPrice(product.price)}
                  </p>
                  <div className="mt-auto pt-4">
                    <button
                      type="button"
                      onClick={() => addToCart(product, 1)}
                      className="flex w-full items-center justify-center gap-2 bg-[#965560] px-4 py-2.5 text-[11.5px] font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#7E434D]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Move to Bag
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
