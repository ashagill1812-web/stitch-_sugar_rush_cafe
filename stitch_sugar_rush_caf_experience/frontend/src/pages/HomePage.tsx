import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import {
  GALLERY_ITEMS,
  IMAGES,
  POPULAR_CATEGORIES,
  TESTIMONIALS,
} from '../data/mockData';

export const HomePage: React.FC = () => {
  const { products, subscribeNewsletter } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const chefSpecial =
    products.find((p) => p.isChefSpecial) ??
    products.find((p) => p.id === 'cloud-berry-souffle-pancakes') ??
    products[0];
  const galleryPreview = GALLERY_ITEMS.slice(0, 6);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    await subscribeNewsletter(newsletterEmail);
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-surface via-primary-container/50 to-peach-container/40 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant shadow-sm">
              <span
                className="material-symbols-outlined text-accent-deep text-title-sm icon-filled"
                aria-hidden="true"
              >
                favorite
              </span>
              <span className="font-label text-label-md text-on-surface">
                Handcrafted Daily in Small Batches
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              A Little Sweetness, A Lot of Happiness!
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Discover your favourite desserts, freshly prepared with love and the finest ingredients. From cloud-soft berry cakes to warm Belgian waffles, every bite is pure joy.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-primary text-on-primary shadow-sm hover:bg-accent hover:text-on-accent transition-colors duration-state-change"
              >
                <span className="font-label text-label-lg">Explore Our Menu</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <Link
                to="/cart"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-accent-deep text-on-accent-deep shadow-sm hover:opacity-90 transition-opacity duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  shopping_bag
                </span>
                <span className="font-label text-label-lg">Order Now</span>
              </Link>
            </div>

            <div className="flex items-center gap-gutter-lg pt-2">
              <div className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-accent-deep text-title-lg icon-filled"
                  aria-hidden="true"
                >
                  star
                </span>
                <span className="font-title text-title-sm text-on-surface tabular-nums">
                  4.9 (2,400+ Reviews)
                </span>
              </div>
              <div className="h-4 w-px bg-outline-variant" />
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-success text-title-lg" aria-hidden="true">
                  eco
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  100% Eggless Options
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-xl overflow-hidden border-4 border-surface-container-lowest shadow-md">
              <img
                src={IMAGES.heroSpread}
                alt="Strawberry cream layer cake, frosted cupcakes, Belgian waffles, and pink milkshake at Sugar Rush Café"
                className="w-full h-[360px] lg:h-[460px] object-cover"
              />
            </div>

            <div className="hidden sm:flex items-center gap-3 absolute -bottom-4 left-6 bg-surface-container-lowest px-4 py-3 rounded-lg border border-outline-variant shadow-md">
              <div className="w-10 h-10 rounded-full bg-peach-container flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-accent-deep icon-filled"
                  aria-hidden="true"
                >
                  cake
                </span>
              </div>
              <div>
                <p className="font-title text-title-sm text-on-surface">
                  Freshly Baked Every Morning
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  30-min express dessert delivery
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-gutter-lg py-section">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-body text-body-md text-accent-deep italic">Sweet Cravings</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Popular Categories
            </h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-1 font-label text-label-lg text-accent-deep hover:underline"
          >
            <span>View All 10 Categories</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chevron_right
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-gutter-md items-stretch">
          {POPULAR_CATEGORIES.map((category) => (
            <Link
              key={category.name}
              to={`/menu?category=${encodeURIComponent(category.filterCategory)}`}
              className="bg-surface-container-lowest rounded-lg p-3 border border-outline-variant shadow-sm flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-state-change h-full"
            >
              <img
                src={category.image}
                alt={category.alt}
                className="w-full h-32 object-cover rounded-md"
              />
              <div className="text-center">
                <h3 className="font-title text-title-sm text-on-surface">{category.name}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {category.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="bg-secondary-container/60 py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg">
          <div className="text-center max-w-2xl mx-auto mb-gutter-xl">
            <span className="font-body text-body-md text-accent-deep italic">
              Loved by Dessert Lovers
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mt-1">
              Our Best Sellers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showWishlistButton={false}
                vegLabel="Pure Veg"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Today's Chef's Special */}
      {chefSpecial && (
        <section className="max-w-7xl mx-auto px-4 sm:px-gutter-lg py-section">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 h-72 lg:h-[420px]">
              <img
                src={chefSpecial.image}
                alt={chefSpecial.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-gutter-xl flex flex-col gap-gutter-md">
              <span className="self-start inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-tertiary text-on-tertiary font-label text-label-md">
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                  auto_awesome
                </span>
                Today&apos;s Chef&apos;s Special
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                {chefSpecial.name}
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {chefSpecial.fullDescription}
              </p>
              <div className="flex items-center gap-gutter-lg">
                <div>
                  {chefSpecial.originalPrice && (
                    <span className="font-body text-body-sm text-on-surface-variant line-through tabular-nums">
                      ₹{chefSpecial.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  <span className="font-headline text-headline-md text-accent-deep ml-2 tabular-nums">
                    ₹{chefSpecial.price.toLocaleString('en-IN')}
                  </span>
                </div>
                <Link
                  to={`/product/${chefSpecial.id}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent-deep text-on-accent-deep hover:opacity-90 transition-opacity duration-state-change font-label text-label-lg"
                >
                  Order Now
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Promotional Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-gutter-lg pb-section">
        <div className="rounded-xl bg-gradient-to-r from-primary-container via-peach-container to-tertiary p-gutter-xl border border-outline-variant flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-2 text-center md:text-left">
            <span className="font-label text-label-md text-accent-deep uppercase tracking-wider">
              Limited Time Treat
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Sweet Moments, Special Offers!
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant">
              Enjoy <strong className="font-semibold text-on-surface">20% Off</strong> your first dessert box or café table booking with code{' '}
              <span className="font-mono text-mono-sm bg-surface-container-lowest px-2.5 py-1 rounded-sm border border-outline-variant text-accent-deep">
                SWEET20
              </span>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/reservation"
              className="px-6 py-3 rounded-full bg-accent-deep text-on-accent-deep font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              Book a Table
            </Link>
            <Link
              to="/menu"
              className="px-6 py-3 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-lg hover:bg-primary-container transition-colors"
            >
              Claim Offer
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-secondary-container/50 py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg">
          <div className="text-center max-w-xl mx-auto mb-gutter-xl">
            <span className="font-body text-body-md text-accent-deep italic">Sweet Words</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Why Guests Adore Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {TESTIMONIALS.map((t) => (
              <article
                key={t.name}
                className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant shadow-sm flex flex-col justify-between gap-gutter-md h-full"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex text-accent-deep">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <span
                        key={idx}
                        className="material-symbols-outlined text-title-md icon-filled"
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {t.quote}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-secondary-container">
                  {t.avatar ? (
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-title text-title-sm ${t.bgClass}`}
                    >
                      {t.initials}
                    </div>
                  )}
                  <div>
                    <p className="font-title text-title-sm text-on-surface">{t.name}</p>
                    <p className="font-body text-body-sm text-on-surface-variant">{t.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview + Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-gutter-lg py-section">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-lg">
          <div>
            <span className="font-body text-body-md text-accent-deep italic">@sugarrushcafe</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Fresh From Our Dessert Bar
            </h2>
          </div>
          <Link to="/gallery" className="font-label text-label-lg text-accent-deep hover:underline">
            Explore Full Gallery →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md mb-section">
          {galleryPreview.map((item) => (
            <Link
              key={item.id}
              to="/gallery"
              className="rounded-lg overflow-hidden border border-outline-variant aspect-square group"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
              />
            </Link>
          ))}
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-gutter-xl border border-outline-variant shadow-sm text-center max-w-3xl mx-auto">
          <h3 className="font-headline text-headline-md text-on-surface">Join the Sweet Club</h3>
          <p className="font-body text-body-md text-on-surface-variant mt-2 mb-6">
            Get secret menu drops, seasonal berry specials, and birthday cake perks straight to your inbox.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 rounded-full bg-surface border border-outline-variant px-5 py-3 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-accent hover:text-on-accent transition-colors"
            >
              Subscribe
            </button>
          </form>
          {subscribed && (
            <p className="font-body text-body-sm text-success mt-3">
              Welcome to the Sweet Club! Check your inbox for your 15% off treat.
            </p>
          )}
        </div>
      </section>
    </>
  );
};
