import React, { useMemo, useState } from 'react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem } from '../types';

type GalleryFilter = 'all' | GalleryItem['category'];

const GALLERY_FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'cakes', label: 'Cakes & Cupcakes' },
  { id: 'waffles', label: 'Waffles & Pancakes' },
  { id: 'drinks', label: 'Milkshakes & Coffees' },
  { id: 'interiors', label: 'Café Interiors' },
  { id: 'bts', label: 'Behind the Scenes' },
];

export const GalleryPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-gutter-lg py-10">
      <div className="text-center max-w-2xl mx-auto mb-gutter-xl">
        <span className="font-body text-body-md text-accent-deep italic">
          Sweet Moments Captured
        </span>
        <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-1">
          Our Dessert Gallery
        </h1>
        <p className="font-body text-body-md text-on-surface-variant mt-2">
          A peek inside our pastel kitchen, sunlit café corners, and handcrafted celebrations.
        </p>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-gutter-xl">
        {GALLERY_FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={
                isActive
                  ? 'px-4 py-2 rounded-full bg-accent-deep text-on-accent-deep font-label text-label-md transition-colors'
                  : 'px-4 py-2 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-md hover:bg-primary-container transition-colors'
              }
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Masonry-Style Layout */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-gutter-lg space-y-gutter-lg">
        {visibleItems.map((item) => (
          <figure
            key={item.id}
            onClick={() => setSelectedItem(item)}
            className="break-inside-avoid bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant shadow-sm group cursor-pointer"
          >
            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.alt}
                className={`w-full ${item.heightClass} object-cover group-hover:scale-105 transition-transform duration-surface-enter`}
              />
            </div>
            <figcaption className="p-4">
              <p className="font-title text-title-sm text-on-surface">{item.title}</p>
              <p className="font-body text-body-sm text-on-surface-variant">{item.subtitle}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-on-primary/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full bg-surface-container-lowest rounded-xl border border-outline-variant shadow-lg overflow-hidden"
          >
            <img
              src={selectedItem.image}
              alt={selectedItem.alt}
              className="w-full max-h-[70vh] object-cover"
            />
            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  {selectedItem.title}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {selectedItem.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
