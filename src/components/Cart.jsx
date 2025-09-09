import React from 'react';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';

const Cart = ({ onClose }) => {
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const { showSuccess, showInfo, showWarning } = useToast();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
      showInfo('تم إزالة المنتج من السلة');
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleRemoveItem = (productId, productName) => {
    removeFromCart(productId);
    showSuccess(`تم إزالة ${productName} من السلة`);
  };

  const handleClearCart = () => {
    if (items.length === 0) {
      showWarning('السلة فارغة بالفعل');
      return;
    }
    clearCart();
    showSuccess('تم إفراغ السلة بنجاح');
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      showWarning('السلة فارغة، أضف منتجات أولاً');
      return;
    }
    showInfo('جاري توجيهك لصفحة الدفع...');
    // هنا يمكن إضافة منطق الانتقال لصفحة الدفع
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>سلة التسوق</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="cart-content">
          {items.length === 0 ? (
            <div className="empty-cart">
              <p>سلة التسوق فارغة</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {items.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p className="cart-item-price">${item.price}</p>
                    </div>
                    <div className="cart-item-controls">
                      <button 
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        className="quantity-btn"
                      >
                        -
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        className="quantity-btn"
                      >
                        +
                      </button>
                    </div>
                    <button 
                      onClick={() => handleRemoveItem(item.id, item.name)}
                      className="remove-btn"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-total">
                  <h3>المجموع: ${getTotalPrice().toFixed(2)}</h3>
                </div>
                <div className="cart-actions">
                  <button onClick={handleClearCart} className="clear-cart-btn">
                    إفراغ السلة
                  </button>
                  <button onClick={handleCheckout} className="checkout-btn">
                    إتمام الشراء
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
