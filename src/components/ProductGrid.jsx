import React from 'react';
import ProductCard from './ProductCard';
import { ProductGridSkeleton } from './ProductSkeleton';

const ProductGrid = ({ products, loading, onViewDetails }) => {
  if (loading) {
    return <ProductGridSkeleton />;
  }

  if (products.length === 0) {
    return (
      <div className="no-products">
        <p>لا توجد منتجات متاحة</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onViewDetails={onViewDetails} />
      ))}
    </div>
  );
};

export default ProductGrid;
