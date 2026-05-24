import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsBar = ({ totalImages, favoritesCount, viewTime }) => {
  return (
    <div className="bg-muted border-y border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-4 md:gap-6 lg:gap-8">
          <div className="flex items-center gap-2 text-sm md:text-base">
            <Icon name="Image" size={18} color="var(--color-accent)" />
            <span className="text-muted-foreground">Total Images:</span>
            <span className="font-semibold text-foreground">{totalImages}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm md:text-base">
            <Icon name="Heart" size={18} color="var(--color-accent)" />
            <span className="text-muted-foreground">Favorites:</span>
            <span className="font-semibold text-foreground">{favoritesCount}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm md:text-base">
            <Icon name="Clock" size={18} color="var(--color-accent)" />
            <span className="text-muted-foreground">Time Spent:</span>
            <span className="font-semibold text-foreground">{viewTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsBar;