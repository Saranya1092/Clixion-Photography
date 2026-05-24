import React from 'react';
import Icon from '../../../components/AppIcon';

const BreadcrumbNav = ({ filters }) => {
  const activeFilters = [];
  
  if (filters?.category && filters?.category !== 'all') {
    activeFilters?.push({ label: 'Category', value: filters?.category });
  }
  if (filters?.location && filters?.location !== 'all') {
    activeFilters?.push({ label: 'Location', value: filters?.location });
  }
  if (filters?.color && filters?.color !== 'all') {
    activeFilters?.push({ label: 'Color', value: filters?.color });
  }

  if (activeFilters?.length === 0) return null;

  return (
    <div className="bg-muted border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-3">
        <div className="flex items-center gap-2 flex-wrap text-sm">
          <span className="text-muted-foreground">Filters:</span>
          {activeFilters?.map((filter, index) => (
            <React.Fragment key={index}>
              <div className="flex items-center gap-1.5 bg-background px-3 py-1.5 rounded-md border border-border">
                <span className="text-muted-foreground font-medium">{filter?.label}:</span>
                <span className="text-foreground capitalize">{filter?.value?.replace('-', ' ')}</span>
              </div>
              {index < activeFilters?.length - 1 && (
                <Icon name="ChevronRight" size={16} color="var(--color-muted-foreground)" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BreadcrumbNav;