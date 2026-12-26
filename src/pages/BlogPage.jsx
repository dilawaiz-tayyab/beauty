import { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/storeData.js';
import SafeImage from '../components/SafeImage.jsx';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);

  const categories = ['All', ...new Set(BLOG_POSTS.map((p) => p.category))];
  const visiblePosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#FDFBF9]">
      <section className="border-b border-[#ECE0DC] bg-[#F8F0EC]">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8 lg:py-16">
          <p className="text-[11.5px] font-semibold tracking-[0.22em] text-[#965560] uppercase">
            The Velvetique Journal
          </p>
          <h1 className="mt-2 font-serif text-[38px] font-medium text-[#2E1E22] sm:text-[48px]">
            Beauty Notes &amp; Rituals
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[14.5px] text-[#6B5359]">
            Ingredient guides, seasonal routines, and thoughtful color edits from our formulation desk.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`border px-5 py-2 text-[12.5px] font-medium transition-colors ${
                selectedCategory === cat
                  ? 'border-[#965560] bg-[#965560] text-white'
                  : 'border-[#E5D5D0] bg-white text-[#4A353B] hover:border-[#965560]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {visiblePosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col border border-[#E8D7D2] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-18px_rgba(56,30,39,0.22)]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#F8F0EC]">
                <SafeImage
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center gap-2 text-[12px] text-[#8A7077]">
                  <span className="font-semibold text-[#965560]">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="mt-3 font-serif text-[26px] font-medium leading-snug text-[#2E1E22] group-hover:text-[#965560]">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-[#5C454B]">
                  {post.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="mt-5 inline-flex items-center gap-1.5 self-start border-b border-[#965560] pb-0.5 text-[12px] font-semibold tracking-[0.12em] text-[#965560] uppercase transition-colors hover:border-[#2E1E22] hover:text-[#2E1E22]"
                >
                  Read Article
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E1E22]/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePost(null)}
        >
          <article
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#E8D7D2] bg-[#FDFBF9] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="fixed right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5D5D0] bg-white text-[#3A282D] shadow-sm hover:text-[#965560] sm:absolute sm:right-4 sm:top-4"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#F8F0EC]">
              <SafeImage
                src={activePost.image}
                alt={activePost.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#8A7077]">
                <span className="font-semibold text-[#965560]">{activePost.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activePost.date}</span>
                <span aria-hidden="true">·</span>
                <span>{activePost.readTime}</span>
              </div>
              <h2 className="mt-3 font-serif text-[32px] font-medium leading-tight text-[#2E1E22]">
                {activePost.title}
              </h2>
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#4E383E]">
                {activePost.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
