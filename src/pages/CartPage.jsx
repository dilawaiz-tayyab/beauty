import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Tag,
  CheckCircle2,
  ArrowRight,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { formatPrice } from '../data/storeData.js';
import SafeImage from '../components/SafeImage.jsx';

export default function CartPage() {
  const {
    cart,
    subtotal,
    discount,
    shippingFee,
    total,
    freeShippingRemaining,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    updateCartQuantity,
    removeFromCart,
    placeOrder,
    user,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [form, setForm] = useState({
    fullName: user?.name || '',
    phone: '',
    city: 'Lahore',
    address: '',
    postalCode: '',
    paymentMethod: 'COD',
  });
  const [formError, setFormError] = useState('');

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.address.trim()) {
      setFormError('Please fill in your full name, phone number, and delivery address.');
      return;
    }
    setFormError('');
    const order = placeOrder(form);
    setConfirmedOrder(order);
    setShowCheckout(false);
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="border border-[#E8D7D2] bg-white p-8 text-center sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F8F0EC] text-[#965560]">
            <CheckCircle2 className="h-8 w-8 stroke-[1.6]" />
          </div>
          <p className="mt-5 text-[11.5px] font-semibold tracking-[0.2em] text-[#965560] uppercase">
            Order Confirmed
          </p>
          <h1 className="mt-2 font-serif text-[36px] font-medium text-[#2E1E22]">
            Thank you, {confirmedOrder.shipping.fullName}
          </h1>
          <p className="mt-3 text-[14.5px] text-[#6B5359]">
            Order <strong className="text-[#2E1E22]">{confirmedOrder.id}</strong> is confirmed and
            being prepared for shipment to {confirmedOrder.shipping.city}.
          </p>

          <div className="mt-8 border-t border-[#EFE3DF] pt-6 text-left">
            <div className="flex justify-between text-[13.5px] text-[#6B5359]">
              <span>Order Date</span>
              <span className="text-[#2E1E22]">{confirmedOrder.date}</span>
            </div>
            <div className="mt-2 flex justify-between text-[13.5px] text-[#6B5359]">
              <span>Payment Method</span>
              <span className="text-[#2E1E22]">
                {confirmedOrder.shipping.paymentMethod === 'COD'
                  ? 'Cash on Delivery'
                  : confirmedOrder.shipping.paymentMethod}
              </span>
            </div>
            <div className="mt-2 flex justify-between text-[15px] font-semibold text-[#2E1E22]">
              <span>Total Amount</span>
              <span className="tabular-nums">{formatPrice(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/track-order"
              className="bg-[#965560] px-7 py-3 text-[12px] font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#7E434D]"
            >
              Track Order
            </Link>
            <Link
              to="/shop"
              className="border border-[#DFCCC6] px-7 py-3 text-[12px] font-semibold tracking-[0.14em] text-[#2E1E22] uppercase hover:bg-[#F8F0EC]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FDFBF9]">
      <section className="border-b border-[#ECE0DC] bg-[#F8F0EC]">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8">
          <h1 className="font-serif text-[38px] font-medium text-[#2E1E22] sm:text-[46px]">
            Shopping Bag
          </h1>
          <p className="mt-2 text-[14px] text-[#6B5359]">
            Enjoy free nationwide shipping on orders over Rs. 999.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {cart.length === 0 ? (
          <div className="border border-[#E8D7D2] bg-white px-6 py-20 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F8F0EC] text-[#965560]">
              <ShoppingBag className="h-7 w-7 stroke-[1.5]" />
            </div>
            <h2 className="mt-5 font-serif text-[30px] font-medium text-[#2E1E22]">
              Your shopping bag is empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[14.5px] text-[#6B5359]">
              Discover our clean botanical serums, daily cleansers, and velvet matte lip shades.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 bg-[#965560] px-8 py-3.5 text-[12px] font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#7E434D]"
            >
              Start Shopping
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Cart Table or Checkout Form */}
            <div className="lg:col-span-8">
              <div className="mb-5 flex items-center gap-2.5 border border-[#E8D7D2] bg-[#FAF4F1] px-4 py-3 text-[13px] text-[#4A353B]">
                <Truck className="h-4 w-4 shrink-0 text-[#965560]" />
                {freeShippingRemaining === 0 ? (
                  <span>Your order qualifies for complimentary free shipping.</span>
                ) : (
                  <span>
                    Add <strong className="tabular-nums">{formatPrice(freeShippingRemaining)}</strong>{' '}
                    more to unlock free shipping.
                  </span>
                )}
              </div>

              {!showCheckout ? (
                <div className="divide-y divide-[#E8D7D2] border border-[#E8D7D2] bg-white">
                  {cart.map((item) => (
                    <div
                      key={item.lineId}
                      className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
                    >
                      <Link
                        to={`/product/${item.id}`}
                        className="h-24 w-24 shrink-0 overflow-hidden border border-[#EFE3DF] bg-[#F8F0EC]"
                      >
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          objectPosition={item.imagePosition}
                          className="h-full w-full object-cover"
                        />
                      </Link>

                      <div className="flex-1">
                        <p className="text-[11px] font-medium tracking-[0.1em] text-[#8A7077] uppercase">
                          {item.categoryLabel}
                        </p>
                        <Link
                          to={`/product/${item.id}`}
                          className="mt-0.5 block font-serif text-[21px] font-medium text-[#2E1E22] hover:text-[#965560]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-[12.5px] text-[#6B5359]">Option: {item.variant}</p>
                        <p className="mt-1 text-[13.5px] font-medium tabular-nums text-[#965560]">
                          {formatPrice(item.price)} each
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-6 sm:justify-end">
                        <div className="flex items-center border border-[#DFCCC6]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.lineId, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="flex h-9 w-9 items-center justify-center hover:bg-[#F8F0EC]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[34px] text-center text-[13.5px] font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.lineId, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="flex h-9 w-9 items-center justify-center hover:bg-[#F8F0EC]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="min-w-[82px] text-right">
                          <span className="text-[15.5px] font-semibold tabular-nums text-[#2E1E22]">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.lineId)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 text-[#9B8288] transition-colors hover:text-[#965560]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <form
                  onSubmit={handleCheckoutSubmit}
                  className="border border-[#E8D7D2] bg-white p-6 sm:p-8"
                >
                  <div className="mb-6 flex items-center justify-between border-b border-[#EFE3DF] pb-4">
                    <h2 className="font-serif text-[28px] font-medium text-[#2E1E22]">
                      Delivery Details
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowCheckout(false)}
                      className="text-[12.5px] font-medium text-[#965560] underline underline-offset-4"
                    >
                      Edit Bag
                    </button>
                  </div>

                  {formError && (
                    <p className="mb-5 border border-[#DFB3B3] bg-[#FCF2F2] px-4 py-2.5 text-[13px] text-[#8F3535]">
                      {formError}
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#3A282D] uppercase">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Ayesha Khan"
                        className="w-full border border-[#DFCCC6] px-3.5 py-2.5 text-[14px] focus:border-[#965560] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#3A282D] uppercase">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="0300 1234567"
                        className="w-full border border-[#DFCCC6] px-3.5 py-2.5 text-[14px] focus:border-[#965560] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#3A282D] uppercase">
                        City
                      </label>
                      <select
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="w-full border border-[#DFCCC6] bg-white px-3.5 py-2.5 text-[14px] focus:border-[#965560] focus:outline-none"
                      >
                        <option>Lahore</option>
                        <option>Karachi</option>
                        <option>Islamabad</option>
                        <option>Rawalpindi</option>
                        <option>Faisalabad</option>
                        <option>Multan</option>
                        <option>Peshawar</option>
                        <option>Quetta</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#3A282D] uppercase">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        value={form.postalCode}
                        onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                        placeholder="54000"
                        className="w-full border border-[#DFCCC6] px-3.5 py-2.5 text-[14px] focus:border-[#965560] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#3A282D] uppercase">
                        Street Address *
                      </label>
                      <textarea
                        rows="2"
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        placeholder="House / Apartment, Street, Area"
                        className="w-full border border-[#DFCCC6] px-3.5 py-2.5 text-[14px] focus:border-[#965560] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="mb-2.5 text-[12px] font-semibold tracking-[0.08em] text-[#3A282D] uppercase">
                      Payment Method
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {[
                        { id: 'COD', label: 'Cash on Delivery' },
                        { id: 'Card', label: 'Debit / Credit Card' },
                        { id: 'JazzCash', label: 'JazzCash / Easypaisa' },
                      ].map((method) => (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setForm({ ...form, paymentMethod: method.id })}
                          className={`border px-4 py-3 text-[13px] font-medium transition-colors ${
                            form.paymentMethod === method.id
                              ? 'border-[#965560] bg-[#FAF0F2] text-[#7E434D]'
                              : 'border-[#DFCCC6] bg-white text-[#4A353B] hover:border-[#965560]'
                          }`}
                        >
                          {method.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-8 w-full bg-[#965560] py-3.5 text-[12.5px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#7E434D]"
                  >
                    Place Order — {formatPrice(total)}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 border border-[#E8D7D2] bg-white p-6">
                <h2 className="border-b border-[#EFE3DF] pb-4 font-serif text-[26px] font-medium text-[#2E1E22]">
                  Order Summary
                </h2>

                {/* Promo code */}
                <form onSubmit={handleApplyPromo} className="mt-5">
                  <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.08em] text-[#3A282D] uppercase">
                    <Tag className="h-3.5 w-3.5 text-[#965560]" />
                    Promo Code
                  </label>
                  <div className="flex">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Try GLOW15"
                      className="flex-1 border border-r-0 border-[#DFCCC6] px-3 py-2 text-[13.5px] uppercase placeholder:normal-case focus:border-[#965560] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="border border-[#2E1E22] bg-[#2E1E22] px-4 text-[11.5px] font-semibold tracking-[0.1em] text-white uppercase hover:bg-[#965560] hover:border-[#965560]"
                    >
                      Apply
                    </button>
                  </div>
                  {appliedPromo && (
                    <div className="mt-2 flex items-center justify-between bg-[#FAF0F2] px-3 py-1.5 text-[12px] text-[#7E434D]">
                      <span>
                        <strong>{appliedPromo.code}</strong> applied ({appliedPromo.label})
                      </span>
                      <button
                        type="button"
                        onClick={removePromoCode}
                        className="underline underline-offset-2"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                  {promoFeedback && !appliedPromo && (
                    <p
                      className={`mt-1.5 text-[12px] ${
                        promoFeedback.ok ? 'text-[#7E434D]' : 'text-[#9F3D3D]'
                      }`}
                    >
                      {promoFeedback.message}
                    </p>
                  )}
                </form>

                {/* Totals */}
                <div className="mt-6 space-y-3 border-t border-[#EFE3DF] pt-5 text-[14px]">
                  <div className="flex justify-between text-[#5C454B]">
                    <span>Subtotal</span>
                    <span className="font-medium tabular-nums text-[#2E1E22]">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#965560]">
                      <span>Promo Discount</span>
                      <span className="font-medium tabular-nums">-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5C454B]">
                    <span>Shipping</span>
                    <span className="font-medium tabular-nums text-[#2E1E22]">
                      {shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#EFE3DF] pt-3.5 text-[17px] font-semibold text-[#2E1E22]">
                    <span>Total</span>
                    <span className="tabular-nums">{formatPrice(total)}</span>
                  </div>
                </div>

                {!showCheckout && (
                  <button
                    type="button"
                    onClick={() => setShowCheckout(true)}
                    className="mt-6 w-full bg-[#965560] py-3.5 text-[12px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#7E434D]"
                  >
                    Proceed to Checkout
                  </button>
                )}

                <p className="mt-3 text-center text-[11.5px] text-[#8A7077]">
                  100% secure checkout · 15-day easy returns
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
