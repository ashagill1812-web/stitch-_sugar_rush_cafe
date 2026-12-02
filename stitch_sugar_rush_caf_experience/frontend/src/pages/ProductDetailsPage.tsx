import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, addToCart } = useApp();

  const product =
    products.find((p) => p.id === id) ??
    products.find((p) => p.id === 'strawberry-cream-shortcake') ??
    products[0];

  const [selectedPortionIdx, setSelectedPortionIdx] = useState(0);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedPortionIdx(0);
    setSelectedAddons([]);
    setQuantity(1);
    setAddedFeedback(false);
  }, [product?.id]);

  if (!product) {
    return null;
  }

  const activePortion = product.portionOptions[selectedPortionIdx] ?? {
    label: 'Standard',
    price: product.price,
  };

  const addonTotal = product.addons
    .filter((a) => selectedAddons.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);

  const unitPrice = activePortion.price + addonTotal;

  const toggleAddon = (addonId: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((item) => item !== addonId) : [...prev, addonId]
    );
  };

  const handleAddToCart = () => {
    const addonNames = product.addons
      .filter((a) => selectedAddons.includes(a.id))
      .map((a) => a.label);
    const subtitleParts = [activePortion.label];
    if (addonNames.length > 0) {
      subtitleParts.push(addonNames.join(', '));
    } else if (product.isVeg) {
      subtitleParts.push('Pure Veg');
    }

    addToCart({
      cartKey: `${product.id}::${activePortion.label}::${selectedAddons.sort().join(',')}`,
      productId: product.id,
      name: product.name,
      subtitle: subtitleParts.join(' · '),
      price: unitPrice,
      quantity,
      image: product.image,
      alt: product.alt,
    });
    setAddedFeedback(true);
  };

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-gutter-lg py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-body-sm text-on-surface-variant mb-gutter-lg">
        <Link to="/" className="hover:text-accent-deep">
          Home
        </Link>
        <span>/</span>
        <Link to="/menu" className="hover:text-accent-deep">
          Our Menu
        </Link>
        <span>/</span>
        <span className="text-on-surface">{product.name}</span>
      </nav>

      {/* Product Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start mb-section">
        <div className="lg:col-span-6">
          <div className="rounded-xl overflow-hidden bg-surface-container-lowest border border-outline-variant shadow-sm">
            <img
              src={product.image}
              alt={product.alt}
              className="w-full h-[380px] lg:h-[500px] object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center gap-3">
            {product.badge && (
              <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
                {product.badge}
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-success font-label text-label-md">
              <span className="w-3 h-3 rounded-sm border border-success flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-success" />
              </span>
              {product.isEggless ? '100% Eggless' : 'Pure Veg'}
            </span>
            <span className="inline-flex items-center gap-1 font-label text-label-md text-on-surface tabular-nums">
              <span className="material-symbols-outlined text-accent-deep text-title-md icon-filled">
                star
              </span>
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
          </div>

          <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
            {product.name}
          </h1>
          <p className="font-headline text-headline-md text-accent-deep tabular-nums">
            ₹{unitPrice.toLocaleString('en-IN')}
          </p>

          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            {product.fullDescription}
          </p>

          {/* Customization Options */}
          <div className="bg-surface-container-lowest rounded-lg p-gutter-md border border-outline-variant flex flex-col gap-4">
            <div>
              <span className="font-label text-label-md text-on-surface block mb-2">
                Choose Portion Size
              </span>
              <div className="flex flex-wrap gap-2">
                {product.portionOptions.map((option, idx) => {
                  const active = idx === selectedPortionIdx;
                  return (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() => setSelectedPortionIdx(idx)}
                      className={
                        active
                          ? 'px-4 py-2 rounded-full bg-accent-deep text-on-accent-deep font-label text-label-md transition-colors'
                          : 'px-4 py-2 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-md hover:bg-primary-container transition-colors'
                      }
                    >
                      {option.label} (₹{option.price.toLocaleString('en-IN')})
                    </button>
                  );
                })}
              </div>
            </div>

            {product.addons.length > 0 && (
              <div>
                <span className="font-label text-label-md text-on-surface block mb-2">
                  Add-on Toppings
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.addons.map((addon) => (
                    <label
                      key={addon.id}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface border border-outline-variant cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedAddons.includes(addon.id)}
                        onChange={() => toggleAddon(addon.id)}
                        className="rounded text-accent-deep focus:ring-accent-deep"
                      />
                      <span className="font-body text-body-sm text-on-surface">
                        {addon.label} (+₹{addon.price})
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-surface-container-lowest border border-outline-variant">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-8 rounded-full hover:bg-primary-container flex items-center justify-center text-on-surface font-title"
              >
                -
              </button>
              <span className="font-title text-title-md text-on-surface tabular-nums w-6 text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-8 h-8 rounded-full hover:bg-primary-container flex items-center justify-center text-on-surface font-title"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-accent-deep text-on-accent-deep font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                shopping_bag
              </span>
              <span>Add to Cart</span>
            </button>
          </div>

          {addedFeedback && (
            <p className="font-body text-body-sm text-success">
              Added to your dessert bag!{' '}
              <Link to="/cart" className="underline font-semibold">
                View Cart & Checkout →
              </Link>
            </p>
          )}

          {/* Ingredients & Allergen Info */}
          <div className="bg-secondary-container/70 rounded-lg p-gutter-md border border-outline-variant flex flex-col gap-2 mt-2">
            <h3 className="font-title text-title-sm text-on-surface">
              Ingredients &amp; Allergen Information
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              <strong>Ingredients:</strong> {product.ingredients}
            </p>
            <p className="font-body text-body-sm text-accent-deep">
              <strong>Allergens:</strong> {product.allergens}
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section>
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-lg">
          Pair It With Something Sweet
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {relatedProducts.map((rel) => (
            <article
              key={rel.id}
              className="bg-surface-container-lowest rounded-lg p-gutter-md border border-outline-variant shadow-sm flex flex-col justify-between gap-3 h-full"
            >
              <div>
                <Link to={`/product/${rel.id}`}>
                  <img
                    src={rel.image}
                    alt={rel.alt}
                    className="w-full h-40 object-cover rounded-md mb-3 hover:scale-105 transition-transform duration-surface-enter"
                  />
                </Link>
                <Link
                  to={`/product/${rel.id}`}
                  className="font-title text-title-md text-on-surface hover:text-accent-deep"
                >
                  {rel.name}
                </Link>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  {rel.shortDescription}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-secondary-container">
                <span className="font-title text-title-sm text-on-surface tabular-nums">
                  ₹{rel.price.toLocaleString('en-IN')}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      cartKey: `${rel.id}::${rel.portionOptions[0]?.label ?? 'Standard'}`,
                      productId: rel.id,
                      name: rel.name,
                      subtitle: `${rel.portionOptions[0]?.label ?? 'Standard'} · Pure Veg`,
                      price: rel.price,
                      image: rel.image,
                      alt: rel.alt,
                    })
                  }
                  className="px-4 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-accent hover:text-on-accent transition-colors"
                >
                  Add
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
