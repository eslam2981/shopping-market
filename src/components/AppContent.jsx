import React, { useState, useEffect } from 'react';
import Header from './Header';
import ProductGrid from './ProductGrid';
import ProductDetail from './ProductDetail';
import AdvancedSearch from './AdvancedSearch';
import Footer from './Footer';
import { ToastContainer } from './Toast';
import { useToast } from '../contexts/ToastContext';
import { products, categories } from '../data/products';

function AppContent() {
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    category: 'الكل',
    inStock: 'الكل',
    sortBy: 'name',
    sortOrder: 'asc'
  });
  const { toasts, removeToast } = useToast();

  useEffect(() => {
    setLoading(true);
    
    // محاكاة تحميل البيانات
    setTimeout(() => {
      let filtered = products;

      // تصفية حسب الفئة
      if (selectedCategory !== 'الكل') {
        filtered = filtered.filter(product => product.category === selectedCategory);
      }

      // تصفية حسب البحث
      if (searchTerm) {
        filtered = filtered.filter(product =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      // تطبيق الفلاتر المتقدمة
      if (filters.category !== 'الكل') {
        filtered = filtered.filter(product => product.category === filters.category);
      }

      if (filters.minPrice) {
        filtered = filtered.filter(product => product.price >= parseFloat(filters.minPrice));
      }

      if (filters.maxPrice) {
        filtered = filtered.filter(product => product.price <= parseFloat(filters.maxPrice));
      }

      if (filters.inStock === 'متوفر') {
        filtered = filtered.filter(product => product.inStock);
      } else if (filters.inStock === 'غير متوفر') {
        filtered = filtered.filter(product => !product.inStock);
      }

      // ترتيب النتائج
      filtered.sort((a, b) => {
        let aValue, bValue;
        
        switch (filters.sortBy) {
          case 'price':
            aValue = a.price;
            bValue = b.price;
            break;
          case 'rating':
            aValue = a.rating;
            bValue = b.rating;
            break;
          case 'discount':
            aValue = a.discount || 0;
            bValue = b.discount || 0;
            break;
          default:
            aValue = a.name;
            bValue = b.name;
        }

        if (filters.sortOrder === 'desc') {
          return aValue < bValue ? 1 : -1;
        }
        return aValue > bValue ? 1 : -1;
      });

      setFilteredProducts(filtered);
      setLoading(false);
    }, 300);
  }, [selectedCategory, searchTerm, filters]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleViewDetails = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseDetails = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="app">
      <Header 
        onSearch={handleSearch}
        onCategoryChange={handleCategoryChange}
        categories={categories}
        selectedCategory={selectedCategory}
      />
      
      <main className="main-content">
        <div className="container">
          <div className="page-header">
            <h2>
              {selectedCategory === 'الكل' ? 'جميع المنتجات' : selectedCategory}
              {searchTerm && ` - نتائج البحث عن "${searchTerm}"`}
            </h2>
            <p className="products-count">
              {filteredProducts.length} منتج متاح
            </p>
          </div>
          
          <AdvancedSearch 
            onFiltersChange={handleFiltersChange}
            categories={categories}
          />
          
          <ProductGrid 
            products={filteredProducts} 
            loading={loading} 
            onViewDetails={handleViewDetails}
          />
        </div>
      </main>
      
      <Footer />
      
      {selectedProduct && (
        <ProductDetail 
          product={selectedProduct} 
          onClose={handleCloseDetails} 
        />
      )}
      
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

export default AppContent;
