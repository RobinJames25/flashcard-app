// src/components/CategoryFilter.jsx
import React, { useState } from 'react';
import '../assets/css/CategoryFilter.css';

const CATEGORIES = [
  { name: 'Art', count: 1 },
  { name: 'CSS', count: 6 },
  { name: 'Geography', count: 4 },
  { name: 'History', count: 1 },
  { name: 'HTML', count: 3 },
  { name: 'JavaScript', count: 14 },
  { name: 'Literature', count: 1 },
  { name: 'Mathematics', count: 1 },
  { name: 'Science', count: 3 },
  { name: 'Web Development', count: 5 },
];

const CategoryFilter = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="filter-wrapper" style={{ position: 'relative' }}>
      
      {/* The Trigger Button */}
      <button 
        className="pill-btn" 
        onClick={() => setIsOpen(!isOpen)}
      >
        All Categories ▾
      </button>

      {/* The Dropdown Menu (Shows only if isOpen is true) */}
      {isOpen && (
        <div className="filter-dropdown">
          {CATEGORIES.map((category) => (
            <label key={category.name} className="filter-item">
              <input type="checkbox" className="real-checkbox" />
              <span className="custom-checkbox"></span>
              <span className="item-text">
                {category.name} <span className="item-count">({category.count})</span>
              </span>
            </label>
          ))}
        </div>
      )}

    </div>
  );
};

export default CategoryFilter;