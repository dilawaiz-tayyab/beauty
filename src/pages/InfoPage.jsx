import { useState } from 'react';
import { PackageSearch, ChevronDown } from 'lucide-react';
import { FAQS, formatPrice } from '../data/storeData.js';
import { useStore } from '../context/StoreContext.jsx';

const CONTENT_MAP = {
  'shipping-policy': {
    eyebrow: 'Customer Care',
    title: 'Shipping Policy',
    paragraphs: [
      'Every Velvetique Beauty order ships with care in recyclable blush-toned protective packaging. Orders placed before 2:00 PM PKT dispatch the same business day.',
      'Complimentary standard shipping applies automatically to all orders over Rs. 999. For orders under Rs. 999, a flat nationwide delivery fee of Rs. 150 applies.',
      'Deliveries to Lahore, Karachi, Islamabad, and Rawalpindi arrive in 2–3 business days. Deliveries to other cities arrive within 3–5 business days.',
    ],
  },
  returns: {
    eyebrow: 'Customer Care',
    title: 'Returns & Refunds',
    paragraphs: [
      'Your satisfaction matters deeply to us. We accept unopened, unused items in their original packaging within 15 days of delivery.',
      'If an item arrives damaged or incorrect, email support@velvetiquebeauty.com within 48 hours of delivery with a clear photo and your order ID for an immediate complimentary replacement.',
      'Approved refunds process within 5–7 business days to your original payment method or as instant store credit.',
    ],
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms & Conditions',
    paragraphs: [
      'By browsing or placing an order on Velvetique Beauty, you agree to provide accurate delivery and contact details so our courier partners can complete fulfillment smoothly.',
      'All prices are listed in Pakistani Rupees (PKR). Promotional codes such as GLOW15 cannot be combined with other site-wide voucher codes unless expressly stated.',
      'We reserve the right to update product availability, packaging aesthetics, and limited-edition offerings without prior notice.',
    ],
  },
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    paragraphs: [
      'We respect your privacy and collect only the information required to fulfill your orders, remember your shopping bag and wishlist, and deliver requested newsletter updates.',
      'Your cart, wishlist, and account preferences remain stored locally on your device unless you choose to contact our support team directly.',
      'We never sell, rent, or trade your personal contact details with third-party marketers.',
    ],
  },
};

export default function InfoPage({ type }) {
  const { orders } = useStore();
  const [orderLookup, setOrderLookup] = useState('');
  const [lookupResult, setLookupResult] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  if (type === 'track-order') {
    const handleLookup = (e) => {
      e.preventDefault();
      const target = orderLookup.trim().toUpperCase();
      const match = orders.find((o) => o.id.toUpperCase() === target);
      if (match) {
        setLookupResult({ found: true, order: match });
      } else {
        setLookupResult({
          found: false,
          message:
            orders.length === 0
              ? 'No orders have been placed on this device yet. Place an order in your cart to track it here.'
              : `No order found matching "${target}". Try one of your recent order numbers below.`,
        });
      }
    };

    return (
      <div className="bg-[#FDFBF9]">
        <section className="border-b border-[#ECE0DC] bg-[#F8F0EC]">
          <div className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 lg:py-16">
            <p className="text-[11.5px] font-semibold tracking-[0.22em] text-[#965560] uppercase">
              Customer Care
            </p>
            <h1 className="mt-2 font-serif text-[38px] font-medium text-[#2E1E22] sm:text-[46px]">
              Track Your Order
            </h1>
            <p className="mt-3 text-[14.5px] text-[#6B5359]">
              Enter your Velvetique order number (for example, VB-1042) to view its current status.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
          <form onSubmit={handleLookup} className="border border-[#E8D7D2] bg-white p-6 sm:p-8">
            <label className="mb-2 flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] text-[#3A282D] uppercase">
              <PackageSearch className="h-4 w-4 text-[#965560]" />
              Order Number
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={orderLookup}
                onChange={(e) => setOrderLookup(e.target.value)}
                placeholder="VB-1042"
                className="flex-1 border border-[#DFCCC6] px-4 py-3 text-[14px] uppercase focus:border-[#965560] focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#965560] px-8 py-3 text-[12px] font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#7E434D]"
              >
                Track
              </button>
            </div>

            {lookupResult && (
              <div className="mt-6 border border-[#EFE3DF] bg-[#FAF4F1] p-5">
                {lookupResult.found ? (
                  <div>
                    <p className="text-[12px] font-semibold tracking-[0.1em] text-[#965560] uppercase">
                      {lookupResult.order.status}
                    </p>
                    <p className="mt-1 font-serif text-[26px] text-[#2E1E22]">
                      Order {lookupResult.order.id}
                    </p>
                    <p className="mt-1 text-[13.5px] text-[#5C454B]">
                      Placed {lookupResult.order.date} · Shipping to{' '}
                      {lookupResult.order.shipping.city}
                    </p>
                    <p className="mt-2 text-[14px] font-semibold tabular-nums text-[#2E1E22]">
                      Total: {formatPrice(lookupResult.order.total)}
                    </p>
                  </div>
                ) : (
                  <p className="text-[14px] text-[#5C454B]">{lookupResult.message}</p>
                )}
              </div>
            )}

            {orders.length > 0 && (
              <div className="mt-6 border-t border-[#EFE3DF] pt-5">
                <p className="text-[11.5px] font-semibold tracking-[0.12em] text-[#8A7077] uppercase">
                  Recent Orders on This Device
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {orders.map((ord) => (
                    <button
                      key={ord.id}
                      type="button"
                      onClick={() => {
                        setOrderLookup(ord.id);
                        setLookupResult({ found: true, order: ord });
                      }}
                      className="border border-[#E5D5D0] bg-[#FDFBF9] px-3.5 py-1.5 text-[12.5px] font-medium text-[#2E1E22] hover:border-[#965560]"
                    >
                      {ord.id}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    );
  }

  if (type === 'faqs') {
    return (
      <div className="bg-[#FDFBF9]">
        <section className="border-b border-[#ECE0DC] bg-[#F8F0EC]">
          <div className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 lg:py-16">
            <p className="text-[11.5px] font-semibold tracking-[0.22em] text-[#965560] uppercase">
              Customer Care
            </p>
            <h1 className="mt-2 font-serif text-[38px] font-medium text-[#2E1E22] sm:text-[46px]">
              Frequently Asked Questions
            </h1>
          </div>
        </section>

        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <div className="divide-y divide-[#E8D7D2] border-y border-[#E8D7D2] bg-white px-6">
            {FAQS.map((faq, idx) => (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq((prev) => (prev === idx ? -1 : idx))}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] font-semibold text-[#2E1E22]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#965560] transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <p className="pb-5 text-[14.5px] leading-relaxed text-[#5C454B]">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const page = CONTENT_MAP[type] || CONTENT_MAP['shipping-policy'];

  return (
    <div className="bg-[#FDFBF9]">
      <section className="border-b border-[#ECE0DC] bg-[#F8F0EC]">
        <div className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 lg:py-16">
          <p className="text-[11.5px] font-semibold tracking-[0.22em] text-[#965560] uppercase">
            {page.eyebrow}
          </p>
          <h1 className="mt-2 font-serif text-[38px] font-medium text-[#2E1E22] sm:text-[46px]">
            {page.title}
          </h1>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="space-y-5 border border-[#E8D7D2] bg-white p-8 text-[15px] leading-relaxed text-[#5C454B] sm:p-10">
          {page.paragraphs.map((para, index) => (
            <p key={index}>{para}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
