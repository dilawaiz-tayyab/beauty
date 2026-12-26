import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Search,
  User,
  ShoppingBag,
  ChevronDown,
  Menu,
  X,
  Heart,
} from 'lucide-react';
import { CATEGORIES, COLLECTIONS } from '../data/storeData.js';
import { useStore } from '../context/StoreContext.jsx';

export default function Navbar() {
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen, user } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `whitespace-nowrap shrink-0 text-[13px] font-medium tracking-[0.04em] transition-colors duration-200 ${
      isActive
        ? 'text-[#965560]'
        : 'text-[#3A282D] hover:text-[#965560]'
    }`;

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 border-b border-[#EADBD6] bg-[#FDFBF9]/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_6px_24px_-16px_rgba(56,30,39,0.28)]' : ''
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Left: Mobile menu button + Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#2E1E22] transition-colors hover:bg-[#F5E9E5] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link
            to="/"
            className="whitespace-nowrap shrink-0 font-serif text-[22px] font-semibold tracking-[0.14em] text-[#2E1E22] sm:text-[25px]"
          >
            VELVETIQUE BEAUTY
          </Link>
        </div>

        {/* Center: Desktop navigation links */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-7">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          {/* Shop Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('shop')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown((prev) => (prev === 'shop' ? null : 'shop'))}
              aria-expanded={openDropdown === 'shop'}
              className="flex items-center gap-1 whitespace-nowrap shrink-0 py-2 text-[13px] font-medium tracking-[0.04em] text-[#3A282D] transition-colors hover:text-[#965560]"
            >
              Shop
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === 'shop' ? 'rotate-180 text-[#965560]' : ''
                }`}
              />
            </button>

            {openDropdown === 'shop' && (
              <div className="absolute left-0 top-full w-64 border border-[#E8D7D2] bg-[#FDFBF9] p-4 shadow-[0_18px_40px_-16px_rgba(56,30,39,0.2)]">
                <div className="mb-2 border-b border-[#EFE3DF] pb-2">
                  <Link
                    to="/shop"
                    className="block py-1 text-[13px] font-semibold text-[#2E1E22] transition-colors hover:text-[#965560]"
                  >
                    Shop All Products
                  </Link>
                  <Link
                    to="/shop?sort=best-sellers"
                    className="block py-1 text-[13px] text-[#6B5359] transition-colors hover:text-[#965560]"
                  >
                    Best Sellers
                  </Link>
                  <Link
                    to="/shop?filter=sale"
                    className="block py-1 text-[13px] text-[#965560] transition-colors hover:text-[#7E434D]"
                  >
                    Limited Time Sale
                  </Link>
                </div>
                <p className="mb-1.5 text-[11px] font-medium tracking-[0.1em] text-[#8A7077] uppercase">
                  By Category
                </p>
                <div className="space-y-0.5">
                  {CATEGORIES.map((category) => (
                    <Link
                      key={category.slug}
                      to={`/categories/${category.slug}`}
                      className="block py-1 text-[13px] text-[#3A282D] transition-colors hover:text-[#965560]"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Collections Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('collections')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'collections' ? null : 'collections'))
              }
              aria-expanded={openDropdown === 'collections'}
              className="flex items-center gap-1 whitespace-nowrap shrink-0 py-2 text-[13px] font-medium tracking-[0.04em] text-[#3A282D] transition-colors hover:text-[#965560]"
            >
              Collections
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === 'collections' ? 'rotate-180 text-[#965560]' : ''
                }`}
              />
            </button>

            {openDropdown === 'collections' && (
              <div className="absolute left-0 top-full w-72 border border-[#E8D7D2] bg-[#FDFBF9] p-4 shadow-[0_18px_40px_-16px_rgba(56,30,39,0.2)]">
                <div className="space-y-2.5">
                  {COLLECTIONS.map((col) => (
                    <Link
                      key={col.slug}
                      to={col.link}
                      className="block border-b border-[#F3EAE6] pb-2.5 last:border-b-0 last:pb-0 group"
                    >
                      <span className="block text-[13px] font-semibold text-[#2E1E22] transition-colors group-hover:text-[#965560]">
                        {col.name}
                      </span>
                      <span className="mt-0.5 block text-[12px] leading-snug text-[#6B5359]">
                        {col.subtitle}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>
          <NavLink to="/blog" className={navLinkClass}>
            Blog
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Right: Functional Utility Icons */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search products"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#2E1E22] transition-colors hover:bg-[#F5E9E5] hover:text-[#965560]"
          >
            <Search className="h-[19px] w-[19px] stroke-[1.7]" />
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlist.length} items)`}
            className="relative hidden h-10 w-10 items-center justify-center rounded-full text-[#2E1E22] transition-colors hover:bg-[#F5E9E5] hover:text-[#965560] sm:inline-flex"
          >
            <Heart className="h-[19px] w-[19px] stroke-[1.7]" />
            {wishlist.length > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C9949B] px-1 text-[10px] font-semibold tabular-nums text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            to="/account"
            aria-label={user ? 'Account profile' : 'Sign in'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#2E1E22] transition-colors hover:bg-[#F5E9E5] hover:text-[#965560]"
          >
            <User className="h-[19px] w-[19px] stroke-[1.7]" />
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#2E1E22] transition-colors hover:bg-[#F5E9E5] hover:text-[#965560]"
          >
            <ShoppingBag className="h-[19px] w-[19px] stroke-[1.7]" />
            {cartCount > 0 && (
              <span className="absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#965560] px-1 text-[10px] font-semibold tabular-nums text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#EADBD6] bg-[#FDFBF9] px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col space-y-1">
            <NavLink
              to="/"
              end
              className="border-b border-[#F2E7E3] py-3 text-[15px] font-medium text-[#2E1E22]"
            >
              Home
            </NavLink>
            <NavLink
              to="/shop"
              className="border-b border-[#F2E7E3] py-3 text-[15px] font-medium text-[#2E1E22]"
            >
              Shop All
            </NavLink>
            <div className="border-b border-[#F2E7E3] py-2.5">
              <p className="mb-2 text-[11px] font-semibold tracking-[0.1em] text-[#8A7077] uppercase">
                Categories
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 pl-1">
                {CATEGORIES.map((category) => (
                  <Link
                    key={category.slug}
                    to={`/categories/${category.slug}`}
                    className="py-0.5 text-[14px] text-[#5B444A] hover:text-[#965560]"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="border-b border-[#F2E7E3] py-2.5">
              <p className="mb-2 text-[11px] font-semibold tracking-[0.1em] text-[#8A7077] uppercase">
                Collections
              </p>
              <div className="flex flex-col gap-1.5 pl-1">
                {COLLECTIONS.map((col) => (
                  <Link
                    key={col.slug}
                    to={col.link}
                    className="py-0.5 text-[14px] text-[#5B444A] hover:text-[#965560]"
                  >
                    {col.name}
                  </Link>
                ))}
              </div>
            </div>
            <NavLink
              to="/about"
              className="border-b border-[#F2E7E3] py-3 text-[15px] font-medium text-[#2E1E22]"
            >
              About Us
            </NavLink>
            <NavLink
              to="/blog"
              className="border-b border-[#F2E7E3] py-3 text-[15px] font-medium text-[#2E1E22]"
            >
              Blog
            </NavLink>
            <NavLink
              to="/contact"
              className="border-b border-[#F2E7E3] py-3 text-[15px] font-medium text-[#2E1E22]"
            >
              Contact
            </NavLink>
            <div className="flex items-center gap-6 pt-4">
              <Link
                to="/wishlist"
                className="flex items-center gap-2 text-[14px] font-medium text-[#3A282D]"
              >
                <Heart className="h-4 w-4 text-[#965560]" />
                Wishlist ({wishlist.length})
              </Link>
              <Link
                to="/account"
                className="flex items-center gap-2 text-[14px] font-medium text-[#3A282D]"
              >
                <User className="h-4 w-4 text-[#965560]" />
                {user ? user.name : 'Sign In'}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
