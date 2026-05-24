import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TechnicalBreakdown = ({ breakdowns }) => {
  return (
    <div className="space-y-8 md:space-y-12 lg:space-y-16">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground text-center">
        Technical Breakdown
      </h2>
      {breakdowns?.map((breakdown, index) => (
        <div
          key={index}
          className={`flex flex-col ${
            index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
          } gap-6 md:gap-8 lg:gap-12 items-center`}
        >
          <div className="w-full lg:w-1/2">
            <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
              <Image
                src={breakdown?.image}
                alt={breakdown?.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-4 md:space-y-6">
            <h3 className="text-xl md:text-2xl font-bold text-foreground">
              {breakdown?.title}
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              {breakdown?.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              {breakdown?.techniques?.map((technique, techIndex) => (
                <div key={techIndex} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-sm bg-accent/10 flex items-center justify-center">
                    <Icon name="Check" size={16} color="var(--color-accent)" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm md:text-base font-medium text-foreground">
                      {technique}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TechnicalBreakdown;