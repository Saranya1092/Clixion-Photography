import React from 'react';
import Icon from '../../../components/AppIcon';

const ProcessTimeline = ({ steps }) => {
  return (
    <div className="space-y-6 md:space-y-8 lg:space-y-12">
      {steps?.map((step, index) => (
        <div key={index} className="flex gap-4 md:gap-6 lg:gap-8">
          <div className="flex flex-col items-center flex-shrink-0">
            <div className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full bg-accent flex items-center justify-center">
              <Icon name={step?.icon} size={24} color="var(--color-accent-foreground)" className="md:w-8 md:h-8 lg:w-10 lg:h-10" />
            </div>
            {index < steps?.length - 1 && (
              <div className="w-0.5 h-16 md:h-20 lg:h-24 bg-border mt-4"></div>
            )}
          </div>

          <div className="flex-1 pb-8 md:pb-12">
            <div className="flex items-center gap-3 mb-2 md:mb-3">
              <span className="text-sm md:text-base font-medium text-accent">
                Step {index + 1}
              </span>
              <span className="text-xs md:text-sm text-muted-foreground">
                {step?.duration}
              </span>
            </div>
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-2 md:mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
              {step?.title}
            </h3>
            <p className="text-sm md:text-base text-foreground/70 mb-3 md:mb-4">
              {step?.description}
            </p>
            {step?.details && (
              <ul className="space-y-2">
                {step?.details?.map((detail, detailIndex) => (
                  <li key={detailIndex} className="flex items-start gap-2">
                    <Icon name="ChevronRight" size={16} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base text-foreground/60">{detail}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProcessTimeline;