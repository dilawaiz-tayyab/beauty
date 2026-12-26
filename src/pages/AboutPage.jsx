import { Link } from 'react-router-dom';
import { Leaf, FlaskConical, HeartHandshake, Recycle, ArrowRight } from 'lucide-react';
import { STORE_IMAGES, BRAND_BENEFITS } from '../data/storeData.js';
import SafeImage from '../components/SafeImage.jsx';

const ICON_MAP = { Leaf, FlaskConical, HeartHandshake, Recycle };

export default function AboutPage() {
  return (
    <div className="bg-[#FDFBF9]">
      {/* Hero Split */}
      <section className="border-b border-[#ECE0DC] bg-[#F8F0EC]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:col-span-6 lg:px-12 lg:py-20">
            <p className="text-[11.5px] font-semibold tracking-[0.22em] text-[#965560] uppercase">
              Our Philosophy
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.4rem,4vw,3.75rem)] font-medium leading-[1.08] text-[#2E1E22] [text-wrap:balance]">
              Clean Beauty Crafted for Quiet Radiance.
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#5C454B]">
              Velvetique Beauty was founded on a simple promise: high-performing skincare and
              velvet makeup should feel gentle on the skin, transparent in its ingredients, and
              effortlessly refined in your daily ritual.
            </p>
            <div className="mt-8">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-[#965560] px-8 py-3.5 text-[12px] font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#7E434D]"
              >
                Explore Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="relative min-h-[320px] lg:col-span-6 lg:min-h-full">
            <SafeImage
              src={STORE_IMAGES.promoBotanicals}
              alt="Velvetique Beauty botanical skincare bottles surrounded by dusty rose garden roses"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-20">
        <p className="text-[11.5px] font-semibold tracking-[0.22em] text-[#965560] uppercase">
          The Brand Story
        </p>
        <h2 className="mt-3 font-serif text-[34px] font-medium text-[#2E1E22] sm:text-[42px]">
          Where Botanical Calm Meets Clinical Precision
        </h2>
        <div className="mt-6 space-y-5 text-[15.5px] leading-relaxed text-[#5C454B]">
          <p>
            Every Velvetique formula starts with skin-barrier integrity. We blend proven active
            concentrations—like 10% Niacinamide, Zinc PCA, and multi-weight hyaluronic acid—with
            soothing Damascus rose hydrosol, green tea polyphenols, and cold-pressed botanical oils.
          </p>
          <p>
            Designed for warm climates and everyday wear, our textures absorb cleanly in seconds,
            leaving behind supple hydration and a soft luminous glow rather than heavy residue.
          </p>
        </div>
      </section>

      {/* Values Grid */}
      <section className="border-y border-[#ECE0DC] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-[34px] font-medium text-[#2E1E22]">
            What We Stand For
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND_BENEFITS.map((item) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <div
                  key={item.id}
                  className="border border-[#ECE0DC] bg-[#FDFBF9] p-6 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F8F0EC] text-[#965560]">
                    <Icon className="h-5 w-5 stroke-[1.6]" />
                  </div>
                  <h3 className="mt-4 font-serif text-[22px] font-medium text-[#2E1E22]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#6B5359]">{item.subtitle}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
