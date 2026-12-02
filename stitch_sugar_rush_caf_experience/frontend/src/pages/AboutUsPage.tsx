import React from 'react';
import { IMAGES } from '../data/mockData';

export const AboutUsPage: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-gutter-lg py-12 lg:py-16">
      <div className="text-center max-w-3xl mx-auto mb-gutter-xl">
        <span className="font-body text-body-md text-accent-deep italic">Our Story</span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface mt-2 text-balance">
          Baked with Love, Served with Happiness.
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant mt-4 text-pretty">
          Born in a sunlit Bandra kitchen in 2021, Sugar Rush Café began with a simple wish: to create a cheerful, welcoming corner where friends gather over warm waffles, berry cakes, and unhurried conversations.
        </p>
      </div>

      <div className="rounded-xl overflow-hidden border border-outline-variant shadow-sm mb-section">
        <img
          src={IMAGES.interior}
          alt="Sunlit Sugar Rush Café interior with pastel pink velvet seating and pastry counter"
          className="w-full h-[340px] lg:h-[460px] object-cover"
        />
      </div>

      {/* Mission & Vision + Quality Promise */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl mb-section items-stretch">
        <article className="bg-surface-container-lowest rounded-lg p-gutter-xl border border-outline-variant shadow-sm flex flex-col gap-4 h-full">
          <div className="w-12 h-12 rounded-full bg-primary-container text-accent-deep flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-sm icon-filled">
              favorite
            </span>
          </div>
          <h2 className="font-headline text-headline-md text-on-surface">
            Brand Mission &amp; Vision
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Our mission is to turn everyday moments into sweet celebrations through honest patisserie craft. We envision Sugar Rush Café as your neighborhood happy place—where every swirl of buttercream and every pour of coffee feels warm and memorable.
          </p>
        </article>

        <article className="bg-surface-container-lowest rounded-lg p-gutter-xl border border-outline-variant shadow-sm flex flex-col gap-4 h-full">
          <div className="w-12 h-12 rounded-full bg-peach-container text-on-peach-container flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-sm">eco</span>
          </div>
          <h2 className="font-headline text-headline-md text-on-surface">
            Fresh Ingredients &amp; Quality Promise
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Zero artificial preservatives, ever. We bake with cultured butter, farm-fresh Mahabaleshwar berries, Belgian couverture chocolate, and pure Madagascar vanilla pods—fresh every single morning at 6:00 AM.
          </p>
        </article>
      </div>

      {/* Our Specialities & Promise */}
      <div className="bg-primary-container/50 rounded-xl p-gutter-xl border border-outline-variant">
        <div className="text-center max-w-xl mx-auto mb-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Our Specialities &amp; Promise
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <div className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant">
            <span className="material-symbols-outlined text-accent-deep text-headline-md mb-2">
              bakery_dining
            </span>
            <h3 className="font-title text-title-md text-on-surface mb-1">
              Small-Batch Patisserie
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              Every sponge, glaze, and compote is made in-house from scratch daily.
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant">
            <span className="material-symbols-outlined text-accent-deep text-headline-md mb-2">
              celebration
            </span>
            <h3 className="font-title text-title-md text-on-surface mb-1">
              100% Eggless Choices
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              Inclusive dessert craft so everyone at the table can celebrate together.
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant">
            <span className="material-symbols-outlined text-accent-deep text-headline-md mb-2">
              local_cafe
            </span>
            <h3 className="font-title text-title-md text-on-surface mb-1">
              Cozy Pastel Corners
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              Designed for sunlit brunch dates, birthday gatherings, and quiet reading.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
