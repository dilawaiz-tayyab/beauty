import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Leaf,
  FlaskConical,
  HeartHandshake,
  Recycle,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
} from 'lucide-react';
import {
  HERO_SLIDES,
  CATEGORIES,
  BRAND_BENEFITS,
  SERVICE_BENEFITS,
  PRODUCTS,
  STORE_IMAGES,
} from '../data/storeData.js';
import ProductCard from '../components/ProductCard.jsx';
import SafeImage from '../components/SafeImage.jsx';

const ICON_MAP = {
  Leaf,
  FlaskConical,
  HeartHandshake,
  Recycle,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
};

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller).slice(0, 4);

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(nextSlide, 6500);
    return () => window.clearInterval(timer);
  }, [paused, nextSlide]);

  const current = HERO_SLIDES[activeSlide];

  return (
    <div>
      {/* 1. Hero Banner / Image Slider */}
      <section
        aria-label="Featured collections"
        className={`relative overflow-hidden bg-gradient-to-r ${current.bgClass}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative mx-auto grid min-h-[500px] max-w-7xl grid-cols-1 items-center lg:min-h-[590px] lg:grid-cols-12">
          {/* Background full-right image for slide 1 seamless luxury editorial feel */}
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            <SafeImage
              key={current.id}
              src={current.image}
              alt={current.imageAlt}
              loading="eager"
              objectPosition={current.objectPosition}
              className="h-full w-full object-cover transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F9F1EC] via-[#F8EFEA]/90 via-42% to-transparent" />
          </div>

          {/* Left Copy Column */}
          <div
            key={current.id}
            className="animate-fade-up relative z-10 px-6 py-14 sm:px-10 md:py-20 lg:col-span-6 lg:px-12 lg:py-24"
          >
            <p className="text-[12px] font-semibold tracking-[0.26em] text-[#965560] uppercase">
              {current.eyebrow}
            </p>
            <h1 className="mt-4 whitespace-pre-line font-serif text-[clamp(2.6rem,4.6vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.01em] text-[#2E1E22] [text-wrap:balance]">
              {current.title}
            </h1>
            <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-[#5C454B]">
              {current.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={current.ctaLink}
                className="inline-flex items-center gap-2.5 bg-[#965560] px-8 py-3.5 text-[12px] font-semibold tracking-[0.16em] text-white uppercase transition-colors duration-200 hover:bg-[#7E434D]"
              >
                {current.ctaText}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/shop?filter=sale"
                className="inline-flex items-center border-b border-[#8C5B63] pb-1 text-[12.5px] font-medium tracking-[0.1em] text-[#4E363C] uppercase transition-colors hover:border-[#965560] hover:text-[#965560]"
              >
                Explore Offers
              </Link>
            </div>
          </div>

          {/* Mobile & Tablet Image Frame */}
          <div className="relative h-72 w-full sm:h-96 lg:hidden">
            <SafeImage
              src={current.image}
              alt={current.imageAlt}
              loading="eager"
              objectPosition={current.objectPosition}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Previous / Next Slider Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5D2CC] bg-white/90 text-[#3A282D] shadow-sm transition-colors hover:bg-[#965560] hover:border-[#965560] hover:text-white sm:left-5 sm:h-11 sm:w-11"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5D2CC] bg-white/90 text-[#3A282D] shadow-sm transition-colors hover:bg-[#965560] hover:border-[#965560] hover:text-white sm:right-5 sm:h-11 sm:w-11"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5">
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === activeSlide ? 'true' : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeSlide
                  ? 'w-7 bg-[#965560]'
                  : 'w-2 bg-[#CBB0B5] hover:bg-[#965560]/70'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Brand Benefits Section */}
      <section aria-label="Our commitments" className="border-y border-[#ECE0DC] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-9">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#EFE2DD]">
            {BRAND_BENEFITS.map((benefit) => {
              const Icon = ICON_MAP[benefit.icon];
              return (
                <div
                  key={benefit.id}
                  className="flex items-center justify-start gap-4 lg:justify-center lg:px-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F8F0EC] text-[#965560]">
                    <Icon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-sans text-[14px] font-semibold text-[#2E1E22]">
                      {benefit.title}
                    </h2>
                    <p className="mt-0.5 text-[12.5px] text-[#6B5359]">{benefit.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Shop By Category */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="text-center">
          <h2 className="font-serif text-[32px] font-medium tracking-[0.06em] text-[#2E1E22] sm:text-[38px]">
            SHOP BY CATEGORY
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-[14.5px] text-[#6B5359]">
            Thoughtfully crafted essentials tailored to every step of your beauty routine.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/categories/${category.slug}`}
              className="group flex flex-col items-center text-center"
            >
              <div
                className="relative aspect-square w-full max-w-[152px] overflow-hidden rounded-full border-2 border-[#EFE0DC] p-1.5 transition-all duration-300 group-hover:border-[#965560]"
                style={{ backgroundColor: category.accentBg }}
              >
                <div className="h-full w-full overflow-hidden rounded-full">
                  <SafeImage
                    src={category.image}
                    alt={category.name}
                    objectPosition={category.imagePosition}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                </div>
              </div>
              <span className="mt-4 font-serif text-[19px] font-medium text-[#2E1E22] transition-colors group-hover:text-[#965560]">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Two-Column Promotional Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch overflow-hidden lg:grid-cols-12">
          {/* Left Dusty Rose Panel */}
          <div className="flex flex-col justify-center bg-[#965560] px-8 py-14 text-white sm:px-12 lg:col-span-5 lg:py-16">
            <p className="text-[11.5px] font-semibold tracking-[0.22em] text-[#F5DADF] uppercase">
              Limited Time Offer
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.1rem,3.4vw,3.1rem)] font-medium leading-[1.1] text-white [text-wrap:balance]">
              Up to 30% Off on Best Sellers.
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#FAF0F2]">
              Glow more, spend less. Treat your skin today!
            </p>
            <div className="mt-8">
              <Link
                to="/shop?filter=sale"
                className="inline-flex items-center gap-2.5 bg-white px-8 py-3.5 text-[12px] font-semibold tracking-[0.15em] text-[#7E434D] uppercase transition-colors hover:bg-[#FAF0EC]"
              >
                Shop the Sale
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Botanical Skincare Image */}
          <div className="relative min-h-[300px] bg-[#F3E6E2] sm:min-h-[380px] lg:col-span-7 lg:min-h-full">
            <SafeImage
              src={STORE_IMAGES.promoBotanicals}
              alt="Luxury lotion bottle, blush cream jar, and botanical serum surrounded by garden roses and green leaves"
              objectPosition="center center"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. Best Sellers Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#EFE3DF] pb-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-[32px] font-medium tracking-[0.06em] text-[#2E1E22] sm:text-[38px]">
              BEST SELLERS
            </h2>
            <p className="mt-1.5 text-[14.5px] text-[#6B5359]">
              Our most-loved daily formulas rated highly by our beauty community.
            </p>
          </div>
          <Link
            to="/shop?sort=best-sellers"
            className="inline-flex items-center gap-1.5 whitespace-nowrap border-b border-[#965560] pb-1 text-[12px] font-semibold tracking-[0.14em] text-[#965560] uppercase transition-colors hover:border-[#2E1E22] hover:text-[#2E1E22]"
          >
            View All
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. Customer Service Benefits Section */}
      <section aria-label="Customer service guarantees" className="border-t border-[#ECE0DC] bg-[#F8F0EC]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_BENEFITS.map((item) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <div key={item.id} className="flex flex-col items-center text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DFC7C1] bg-white text-[#965560]">
                    <Icon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-sans text-[12.5px] font-semibold tracking-[0.14em] text-[#2E1E22]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#6B5359]">{item.subtitle}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
