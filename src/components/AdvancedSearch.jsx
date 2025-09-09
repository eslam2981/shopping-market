import React, { useState } from 'react';

const AdvancedSearch = ({ onFiltersChange, categories }) => {
  const [filters, setFilters] = useState({
    category: 'الكل',
    inStock: 'الكل',
    sortBy: 'name',
    sortOrder: 'asc'
  });

  const [showFilters, setShowFilters] = useState(false);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      category: 'الكل',
      inStock: 'الكل',
      sortBy: 'name',
      sortOrder: 'asc'
    };
    setFilters(defaultFilters);
    onFiltersChange(defaultFilters);
  };

  return (
    <div className="advanced-search">
      <div className="search-controls">
        <button 
          className="filter-toggle"
          onClick={() => setShowFilters(!showFilters)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
          </svg>
          فلاتر البحث 
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {showFilters ? 
              <polyline points="18 15 12 9 6 15"/> : 
              <polyline points="6 9 12 15 18 9"/>
            }
          </svg>
        </button>
        
        <div className="sort-controls">
          <select 
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            className="sort-select"
          >
            <option value="name">ترتيب حسب الاسم</option>
            <option value="price">ترتيب حسب السعر</option>
            <option value="rating">ترتيب حسب التقييم</option>
            <option value="discount">ترتيب حسب الخصم</option>
          </select>
          
          <button 
            className="sort-order"
            onClick={() => handleFilterChange('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {filters.sortOrder === 'asc' ? 
                <polyline points="17 11 12 6 7 11"/> :
                <polyline points="7 13 12 18 17 13"/>
              }
            </svg>
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="filters-panel">

          <div className="filter-group">
            <label>الفئة:</label>
            <select 
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="category-select"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>التوفر:</label>
            <select 
              value={filters.inStock}
              onChange={(e) => handleFilterChange('inStock', e.target.value)}
              className="stock-select"
            >
              <option value="الكل">الكل</option>
              <option value="متوفر">متوفر فقط</option>
              <option value="غير متوفر">غير متوفر</option>
            </select>
          </div>

          <div className="filter-actions">
            <button onClick={resetFilters} className="reset-filters">
              إعادة تعيين
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedSearch;
