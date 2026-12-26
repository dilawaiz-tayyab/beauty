import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/storeData.js';
import ProductCard from '../components/ProductCard.jsx';
import SafeImage from '../components/SafeImage.jsx';

export default function CategoriesPage() {
  const { slug } = useParams();
  const activeCategory = slug ? CATEGORIES.find((c) => c.slug === slug) : null;

  if (slug && activeCategory) {
    const categoryProducts = PRODUCTS.filter((p) => p.category === activeCategory.slug);
    return (
      <div className="bg-[#FDFBF9]">
        <section className="border-b border-[#ECE0DC] bg-[#F8F0EC]">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-12 text-center sm:px-6 md:flex-row md:justify-between md:text-left lg:px-8 lg:py-16">
            <div>
              <div className="flex items-center justify-center gap-2 text-[12px] text-[#8A7077] md:justify-start">
                <Link to="/categories" className="hover:text-[#965560]">
                  Categories
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[#2E1E22]">{activeCategory.name}</span>
              </div>
              <h1 className="mt-2 font-serif text-[38px] font-medium text-[#2E1E22] sm:text-[48px]">
                {activeCategory.name}
              </h1>
              <p className="mt-2 max-w-lg text-[15px] text-[#6B5359]">
                {activeCategory.description}
              </p>
            </div>
            <div
              className="h-32 w-32 shrink-0 overflow-hidden rounded-full border-2 border-[#E7D4CE] p-1.5 sm:h-36 sm:w-36"
              style={{ backgroundColor: activeCategory.accentBg }}
            >
              <SafeImage
                src={activeCategory.image}
                alt={activeCategory.name}
                objectPosition={activeCategory.imagePosition}
                className="h-full w-full rounded-full object-cover"
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center gap-2 border-b border-[#EFE3DF] pb-5">
            <Link
              to="/categories"
              className="border border-[#E5D5D0] bg-white px-4 py-1.5 text-[12.5px] font-medium text-[#4A353B] hover:border-[#965560]"
            >
              All Categories
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/categories/${cat.slug}`}
                className={`border px-4 py-1.5 text-[12.5px] font-medium transition-colors ${
                  cat.slug === activeCategory.slug
                    ? 'border-[#965560] bg-[#965560] text-white'
                    : 'border-[#E5D5D0] bg-white text-[#4A353B] hover:border-[#965560]'
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FDFBF9]">
      <section className="border-b border-[#ECE0DC] bg-[#F8F0EC]">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8 lg:py-16">
          <p className="text-[11.5px] font-semibold tracking-[0.22em] text-[#965560] uppercase">
            Curated Departments
          </p>
          <h1 className="mt-2 font-serif text-[36px] font-medium text-[#2E1E22] sm:text-[46px]">
            Shop by Category
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[14.5px] text-[#6B5359]">
            Explore clean formulas across skincare, velvet makeup, haircare, bodycare, sun care, and gift sets.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => {
            const count = PRODUCTS.filter((p) => p.category === category.slug).length;
            return (
              <Link
                key={category.slug}
                to={`/categories/${category.slug}`}
                className="group flex flex-col border border-[#E8D7D2] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-18px_rgba(56,30,39,0.22)]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F8F0EC]">
                  <SafeImage
                    src={category.image}
                    alt={category.name}
                    objectPosition={category.imagePosition}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between">
                  <h2 className="font-serif text-[26px] font-medium text-[#2E1E22] group-hover:text-[#965560]">
                    {category.name}
                  </h2>
                  <span className="text-[12px] tabular-nums text-[#8A7077]">
                    {count} {count === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-[#6B5359]">
                  {category.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.12em] text-[#965560] uppercase">
                  Explore {category.name}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
