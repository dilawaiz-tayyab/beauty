import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Mail, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function Footer() {
  const { subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = subscribeNewsletter(email);
    setFeedback(result);
    if (result.ok) {
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#381E27] text-[#F5EAED]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Column 1: Brand Info */}
          <div>
            <Link
              to="/"
              className="inline-block font-serif text-[26px] font-semibold tracking-[0.12em] text-white"
            >
              VELVETIQUE
            </Link>
            <span className="mt-0.5 block text-[11px] font-medium tracking-[0.28em] text-[#D7B6BF]">
              BEAUTY
            </span>
            <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-[#DCC4CB]">
              Clean, dermatologist-tested skincare and luxury cosmetics designed to celebrate
              natural radiance with botanical integrity.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Velvetique Beauty on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#5C3643] text-[#F0DDE2] transition-colors hover:border-[#C9949B] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Velvetique Beauty on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#5C3643] text-[#F0DDE2] transition-colors hover:border-[#C9949B] hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Velvetique Beauty on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#5C3643] text-[#F0DDE2] transition-colors hover:border-[#C9949B] hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="mailto:support@velvetiquebeauty.com"
                aria-label="Email Velvetique Beauty"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#5C3643] text-[#F0DDE2] transition-colors hover:border-[#C9949B] hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-sans text-[12px] font-semibold tracking-[0.14em] text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-2.5 text-[13.5px] text-[#DCC4CB]">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition-colors hover:text-white">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/categories" className="transition-colors hover:text-white">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="transition-colors hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Care */}
          <div>
            <h3 className="font-sans text-[12px] font-semibold tracking-[0.14em] text-white uppercase">
              Customer Care
            </h3>
            <ul className="mt-5 space-y-2.5 text-[13.5px] text-[#DCC4CB]">
              <li>
                <Link to="/track-order" className="transition-colors hover:text-white">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="transition-colors hover:text-white">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/returns" className="transition-colors hover:text-white">
                  Returns &amp; Refunds
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition-colors hover:text-white">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="transition-colors hover:text-white">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="font-sans text-[12px] font-semibold tracking-[0.14em] text-white uppercase">
              Newsletter
            </h3>
            <p className="mt-5 text-[13.5px] leading-relaxed text-[#DCC4CB]">
              Subscribe to get special offers, beauty tips and more.
            </p>
            <form onSubmit={handleSubmit} className="mt-4 space-y-2.5" noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="w-full border border-[#613A47] bg-[#2B151D] px-4 py-2.5 text-[13.5px] text-white placeholder-[#B89AA3] focus:border-[#D7A8B0] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full bg-[#C9949B] px-5 py-2.5 text-[12px] font-semibold tracking-[0.14em] text-[#2B151D] uppercase transition-colors hover:bg-[#DAA9B0]"
              >
                Subscribe
              </button>
            </form>
            {feedback && (
              <p
                className={`mt-2.5 flex items-start gap-1.5 text-[12px] ${
                  feedback.ok ? 'text-[#E9C8CE]' : 'text-[#F5B4B4]'
                }`}
              >
                {feedback.ok && <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
                <span>{feedback.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Payment Methods */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#522D39] pt-8 text-[12.5px] text-[#CBB0B8] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Velvetique Beauty. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium tracking-[0.08em] text-[#EAD9DE]">
            <span className="border border-[#5E3945] px-2.5 py-1">VISA</span>
            <span className="border border-[#5E3945] px-2.5 py-1">MASTERCARD</span>
            <span className="border border-[#5E3945] px-2.5 py-1">COD</span>
            <span className="border border-[#5E3945] px-2.5 py-1">JAZZCASH</span>
            <span className="border border-[#5E3945] px-2.5 py-1">EASYPAISA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
