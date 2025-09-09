import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';

const ProductDetail = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const { showSuccess, showError, showInfo } = useToast();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const images = [
    product.image,
    product.image, // في التطبيق الحقيقي، ستكون هناك صور متعددة
    product.image,
  ];

  const handleAddToCart = () => {
    if (!product.inStock) {
      showError('هذا المنتج غير متوفر حالياً');
      return;
    }
    
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    showSuccess(`تم إضافة ${quantity} من ${product.name} إلى السلة`);
    onClose();
  };

  const handleBuyNow = () => {
    if (!product.inStock) {
      showError('هذا المنتج غير متوفر حالياً');
      return;
    }
    
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    showInfo('تم إضافة المنتج للسلة، يمكنك الآن إتمام عملية الشراء');
    onClose();
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="product-detail-overlay" onClick={onClose}>
      <div className="product-detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="product-detail-content">
          <div className="product-detail-images">
            <div className="main-image">
              <img src={images[selectedImage]} alt={product.name} />
              {product.discount > 0 && (
                <div className="discount-badge">-{product.discount}%</div>
              )}
            </div>
            <div className="image-thumbnails">
              {images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                />
              ))}
            </div>
          </div>

          <div className="product-detail-info">
            <div className="product-header">
              <h1>{product.name}</h1>
              <div className="product-rating">
                <span className="stars">
                  {'★'.repeat(Math.floor(product.rating))}
                  {'☆'.repeat(5 - Math.floor(product.rating))}
                </span>
                <span className="rating-number">({product.rating})</span>
              </div>
            </div>

            <div className="product-price">
              <span className="current-price">${product.price}</span>
              {product.originalPrice > product.price && (
                <span className="original-price">${product.originalPrice}</span>
              )}
            </div>

            <div className="product-category">
              <strong>الفئة:</strong> {product.category}
            </div>

            <div className="product-description">
              <h3>وصف المنتج</h3>
              <p>{product.description}</p>
            </div>

            <div className="product-features">
              <h3>المميزات</h3>
              <ul>
                <li>جودة عالية ومضمونة</li>
                <li>ضمان لمدة سنة واحدة</li>
                <li>شحن مجاني للطلبات فوق $100</li>
                <li>إمكانية الإرجاع خلال 30 يوم</li>
              </ul>
            </div>

            <div className="product-actions">
              <div className="quantity-selector">
                <label>الكمية:</label>
                <div className="quantity-controls">
                  <button 
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span className="quantity-display">{quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= 10}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="action-buttons">
                <button 
                  className={`add-to-cart-btn ${!product.inStock ? 'disabled' : ''}`}
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  {product.inStock ? `أضف ${quantity} إلى السلة` : 'نفدت الكمية'}
                </button>
                
                <button 
                  className="buy-now-btn" 
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                >
                  اشتري الآن
                </button>
              </div>
            </div>

            <div className="product-stock">
              {product.inStock ? (
                <span className="in-stock">✓ متوفر في المخزن</span>
              ) : (
                <span className="out-of-stock">✗ نفدت الكمية</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
