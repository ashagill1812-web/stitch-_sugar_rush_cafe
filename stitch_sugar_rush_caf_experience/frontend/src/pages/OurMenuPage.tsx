import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import { MENU_CATEGORIES } from '../data/mockData';
import { MenuCategory } from '../types';

type SortMode = 'popular' | 'rating' | 'price-low' | 'price-high';

export const OurMenuPage: React.FC = () => {
  const { products } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('category') as 'All' | MenuCategory) || 'All';

  const [activeCategory, setActiveCategory] = useState<'All' | MenuCategory>(
    MENU_CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('popular');

  useEffect(() => {
    const paramCat = searchParams.get('category') as 'All' | MenuCategory | null;
    if (paramCat && MENU_CATEGORIES.includes(paramCat)) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: 'All' | MenuCategory) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const catMatch = activeCategory === 'All' || item.category === activeCategory;
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    const sorted = [...list];
    if (sortMode === 'price-low') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortMode === 'price-high') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortMode === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [products, activeCategory, searchQuery, sortMode]);

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-gutter-lg py-10">
      {/* Page Title & Search/Sort Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl">
        <div>
          <span className="font-body text-body-md text-accent-deep italic">
            Freshly Prepared Every Day
          </span>
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
            Our Sweet Menu
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex items-center min-w-[260px]">
            <span
              className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-title-md pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cakes, waffles, shakes..."
              className="w-full rounded-full bg-surface-container-lowest border border-outline-variant pl-10 pr-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>

          <select
            aria-label="Sort menu items"
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            className="rounded-full bg-surface-container-lowest border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <option value="popular">Sort: Popularity</option>
            <option value="rating">Sort: Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5 mb-gutter-xl" role="tablist" aria-label="Menu categories">
        {MENU_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleCategoryChange(cat)}
              className={
                isActive
                  ? 'px-4 py-2 rounded-full bg-accent-deep text-on-accent-deep font-label text-label-md transition-colors'
                  : 'px-4 py-2 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-primary-container font-label text-label-md transition-colors'
              }
            >
              {cat === 'All' ? 'All Items' : cat}
            </button>
          );
        })}
      </div>

      {/* Responsive Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter-lg items-stretch">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} vegLabel="Veg" />
          ))}
        </div>
      ) : (
        <div className="bg-surface-container-lowest rounded-xl p-gutter-xl border border-outline-variant text-center max-w-md mx-auto">
          <span className="material-symbols-outlined text-display-md-mobile text-accent-deep mb-2">
            cake
          </span>
          <h2 className="font-headline text-headline-sm text-on-surface">
            No desserts matched your search
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant mt-1 mb-4">
            Try clearing your search or exploring all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              handleCategoryChange('All');
            }}
            className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md"
          >
            Show All Desserts
          </button>
        </div>
      )}
    </div>
  );
};
