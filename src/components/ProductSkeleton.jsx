import React from 'react';

const ProductSkeleton = () => {
  return (
    <div className="product-card skeleton">
      <div className="skeleton-image"></div>
      <div className="product-info">
        <div className="skeleton-line skeleton-title"></div>
        <div className="skeleton-line skeleton-category"></div>
        <div className="skeleton-rating">
          <div className="skeleton-stars"></div>
          <div className="skeleton-rating-number"></div>
        </div>
        <div className="skeleton-price">
          <div className="skeleton-current-price"></div>
          <div className="skeleton-original-price"></div>
        </div>
        <div className="skeleton-buttons">
          <div className="skeleton-button"></div>
          <div className="skeleton-button"></div>
        </div>
      </div>
    </div>
  );
};

const ProductGridSkeleton = ({ count = 8 }) => {
  return (
    <div className="product-grid">
      {Array.from({ length: count }).map((_, index) => (
        <ProductSkeleton key={index} />
      ))}
    </div>
  );
};

export { ProductSkeleton, ProductGridSkeleton };
