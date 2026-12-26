import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { FREE_SHIPPING_THRESHOLD, formatPrice } from '../data/storeData.js';
import SafeImage from './SafeImage.jsx';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    subtotal,
    discount,
    freeShippingRemaining,
  } = useStore();

  if (!isCartOpen) return null;

  const progress = Math.min(
    100,
    Math.round(((subtotal - discount) / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-[#2E1E22]/45 backdrop-blur-[2px]"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FDFBF9] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8D7D2] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#965560]" />
            <h2 className="font-serif text-[24px] font-medium text-[#2E1E22]">Your Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4D383D] transition-colors hover:bg-[#F3E6E2]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        {cart.length > 0 && (
          <div className="border-b border-[#EFE3DF] bg-[#F8F0EC] px-6 py-3">
            <div className="flex items-center gap-2 text-[12.5px] text-[#4D383D]">
              <Truck className="h-4 w-4 shrink-0 text-[#965560]" />
              {freeShippingRemaining === 0 ? (
                <span>You have unlocked complimentary free shipping.</span>
              ) : (
                <span>
                  Add <strong className="tabular-nums">{formatPrice(freeShippingRemaining)}</strong>{' '}
                  more for free shipping.
                </span>
              )}
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden bg-[#E8D7D2]">
              <div
                className="h-full bg-[#965560] transition-all duration-300"
                style={{ width: `${Math.max(4, progress)}%` }}
              />
            </div>
          </div>
        )}

        {/* Line Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5EAE6] text-[#965560]">
                <ShoppingBag className="h-7 w-7 stroke-[1.5]" />
              </div>
              <h3 className="mt-5 font-serif text-[24px] font-medium text-[#2E1E22]">
                Your bag is empty
              </h3>
              <p className="mt-2 max-w-[260px] text-[13.5px] text-[#6B5359]">
                Explore our clean skincare and velvet makeup essentials to begin your ritual.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsCartOpen(false)}
                className="mt-6 bg-[#965560] px-7 py-3 text-[12px] font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#7E434D]"
              >
                Shop Now
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#EFE3DF]">
              {cart.map((item) => (
                <li key={item.lineId} className="flex gap-4 py-4">
                  <Link
                    to={`/product/${item.id}`}
                    onClick={() => setIsCartOpen(false)}
                    className="h-20 w-20 shrink-0 overflow-hidden border border-[#E8D7D2] bg-[#F8F0EC]"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      objectPosition={item.imagePosition}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/product/${item.id}`}
                          onClick={() => setIsCartOpen(false)}
                          className="text-[14px] font-semibold leading-snug text-[#2E1E22] hover:text-[#965560]"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-[12px] text-[#8A7077]">{item.variant}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.lineId)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#9B8288] transition-colors hover:text-[#965560]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-2.5">
                      <div className="flex items-center border border-[#DFCCC6] bg-white">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.lineId, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center text-[#3A282D] hover:bg-[#F8F0EC]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[28px] text-center text-[13px] font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.lineId, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center text-[#3A282D] hover:bg-[#F8F0EC]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-[14px] font-semibold tabular-nums text-[#2E1E22]">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {cart.length > 0 && (
          <div className="border-t border-[#E8D7D2] bg-white px-6 py-5">
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-[#6B5359]">Subtotal</span>
              <span className="text-[16px] font-semibold tabular-nums text-[#2E1E22]">
                {formatPrice(subtotal)}
              </span>
            </div>
            {discount > 0 && (
              <div className="mt-1.5 flex items-center justify-between text-[13px] text-[#965560]">
                <span>Discount applied</span>
                <span className="tabular-nums">-{formatPrice(discount)}</span>
              </div>
            )}
            <p className="mt-2 text-[12px] text-[#8A7077]">
              Promo codes and delivery details can be applied in your full cart.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                to="/cart"
                onClick={() => setIsCartOpen(false)}
                className="block w-full bg-[#965560] py-3 text-center text-[12px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#7E434D]"
              >
                View Cart &amp; Checkout
              </Link>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="block w-full border border-[#DFCCC6] py-2.5 text-center text-[12px] font-medium tracking-[0.1em] text-[#3A282D] uppercase transition-colors hover:bg-[#F8F0EC]"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
