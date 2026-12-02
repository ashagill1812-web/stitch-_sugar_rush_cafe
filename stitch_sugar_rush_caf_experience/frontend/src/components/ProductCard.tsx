import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  showWishlistButton?: boolean;
  vegLabel?: string;
}

const BADGE_CLASSES = {
  primary: 'bg-primary-container text-on-primary-container',
  peach: 'bg-peach-container text-on-peach-container',
  tertiary: 'bg-tertiary text-on-tertiary',
};

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showWishlistButton = true,
  vegLabel = 'Pure Veg',
}) => {
  const { addToCart, wishlistIds, toggleWishlist } = useApp();
  const isWishlisted = wishlistIds.includes(product.id);
  const defaultPortion = product.portionOptions[0]?.label ?? 'Standard';

  const handleAdd = () => {
    addToCart({
      cartKey: `${product.id}::${defaultPortion}`,
      productId: product.id,
      name: product.name,
      subtitle: `${defaultPortion}${product.isVeg ? ' · Pure Veg' : ''}`,
      price: product.price,
      image: product.image,
      alt: product.alt,
    });
  };

  return (
    <article className="bg-surface-container-lowest rounded-lg p-gutter-md border border-outline-variant shadow-sm flex flex-col justify-between gap-3 hover:-translate-y-1 transition-transform duration-state-change h-full">
      <div>
        <div className="relative rounded-md overflow-hidden mb-3">
          <Link to={`/product/${product.id}`}>
            <img
              src={product.image}
              alt={product.alt}
              className="w-full h-44 object-cover hover:scale-105 transition-transform duration-surface-enter"
            />
          </Link>

          {product.badge && (
            <span
              className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                BADGE_CLASSES[product.badgeVariant ?? 'primary']
              }`}
            >
              {product.badge}
            </span>
          )}

          {showWishlistButton && (
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface-container-lowest/90 flex items-center justify-center text-accent-deep hover:bg-primary-container transition-colors"
            >
              <span
                className={`material-symbols-outlined text-title-md ${
                  isWishlisted ? 'icon-filled' : ''
                }`}
              >
                {isWishlisted ? 'favorite' : 'favorite_border'}
              </span>
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="inline-flex items-center gap-1 text-success font-label text-label-sm">
            <span className="w-2.5 h-2.5 rounded-sm border border-success flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-success" />
            </span>
            {vegLabel}
          </span>
          <span className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface tabular-nums">
            <span
              className="material-symbols-outlined text-accent-deep text-body-md icon-filled"
              aria-hidden="true"
            >
              star
            </span>
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="font-title text-title-md text-on-surface hover:text-accent-deep transition-colors"
        >
          {product.name}
        </Link>
        <p className="font-body text-body-sm text-on-surface-variant mt-1">
          {product.shortDescription}
        </p>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-secondary-container">
        <span className="font-title text-title-md text-on-surface tabular-nums">
          ₹{product.price.toLocaleString('en-IN')}
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-accent hover:text-on-accent transition-colors duration-state-change"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
};
