import React from 'react';

import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const FilterBar = ({ 
  selectedCategory, 
  onCategoryChange, 
  selectedSort, 
  onSortChange,
  selectedLocation,
  onLocationChange,
  selectedColor,
  onColorChange,
  onClearFilters,
  activeFiltersCount 
}) => {
  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'portrait', label: 'Portrait' },
    { value: 'landscape', label: 'Landscape' },
    { value: 'wedding', label: 'Wedding' },
    { value: 'commercial', label: 'Commercial' },
    { value: 'street', label: 'Street' },
    { value: 'fine-art', label: 'Fine Art' }
  ];

  const sortOptions = [
    { value: 'recent', label: 'Most Recent' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'curated', label: 'Photographer\'s Choice' },
    { value: 'oldest', label: 'Oldest First' }
  ];

  const locationOptions = [
    { value: 'all', label: 'All Locations' },
    { value: 'new-york', label: 'New York' },
    { value: 'los-angeles', label: 'Los Angeles' },
    { value: 'paris', label: 'Paris' },
    { value: 'tokyo', label: 'Tokyo' },
    { value: 'london', label: 'London' }
  ];

  const colorOptions = [
    { value: 'all', label: 'All Colors' },
    { value: 'warm', label: 'Warm Tones' },
    { value: 'cool', label: 'Cool Tones' },
    { value: 'monochrome', label: 'Black & White' },
    { value: 'vibrant', label: 'Vibrant' },
    { value: 'muted', label: 'Muted' }
  ];

  return (
    <div className="bg-card border-b border-border sticky top-16 z-30">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4 md:py-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 flex-1">
            <Select
              options={categories}
              value={selectedCategory}
              onChange={onCategoryChange}
              placeholder="Category"
            />
            
            <Select
              options={sortOptions}
              value={selectedSort}
              onChange={onSortChange}
              placeholder="Sort by"
            />
            
            <Select
              options={locationOptions}
              value={selectedLocation}
              onChange={onLocationChange}
              placeholder="Location"
            />
            
            <Select
              options={colorOptions}
              value={selectedColor}
              onChange={onColorChange}
              placeholder="Color Palette"
            />
          </div>

          {activeFiltersCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              iconName="X"
              iconPosition="left"
              onClick={onClearFilters}
              className="w-full lg:w-auto"
            >
              Clear Filters ({activeFiltersCount})
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;