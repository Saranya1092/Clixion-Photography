import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PackageComparison = ({ packages, onSelectPackage }) => {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[768px]">
        <div className="grid grid-cols-4 gap-4 md:gap-6">
          <div className="col-span-1">
            <div className="h-32 md:h-40 lg:h-48 flex items-end pb-4 md:pb-6">
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
                Features
              </h3>
            </div>
          </div>

          {packages?.map((pkg, index) => (
            <div key={index} className="col-span-1">
              <div className={`h-32 md:h-40 lg:h-48 rounded-sm border-2 p-4 md:p-6 flex flex-col justify-between ${
                pkg?.popular ? 'border-accent bg-accent/5' : 'border-border bg-card'
              }`}>
                {pkg?.popular && (
                  <div className="inline-flex items-center gap-1 bg-accent text-accent-foreground px-2 py-1 rounded-sm text-xs font-medium self-start mb-2">
                    <Icon name="Star" size={12} />
                    <span>Most Popular</span>
                  </div>
                )}
                <div>
                  <h4 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {pkg?.name}
                  </h4>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl md:text-3xl font-bold text-foreground">
                      ${pkg?.price}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {pkg?.priceUnit}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 md:mt-6 space-y-2">
          {packages?.[0]?.features?.map((_, featureIndex) => (
            <div key={featureIndex} className="grid grid-cols-4 gap-4 md:gap-6 py-3 md:py-4 border-b border-border">
              <div className="col-span-1">
                <span className="text-sm md:text-base text-foreground">
                  {packages?.[0]?.features?.[featureIndex]?.name}
                </span>
              </div>
              {packages?.map((pkg, pkgIndex) => (
                <div key={pkgIndex} className="col-span-1 flex items-center justify-center">
                  {pkg?.features?.[featureIndex]?.included ? (
                    typeof pkg?.features?.[featureIndex]?.value === 'boolean' ? (
                      <Icon name="Check" size={20} color="var(--color-accent)" />
                    ) : (
                      <span className="text-sm md:text-base font-medium text-foreground">
                        {pkg?.features?.[featureIndex]?.value}
                      </span>
                    )
                  ) : (
                    <Icon name="X" size={20} color="var(--color-muted-foreground)" />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-4 md:gap-6 mt-6 md:mt-8">
          <div className="col-span-1"></div>
          {packages?.map((pkg, index) => (
            <div key={index} className="col-span-1">
              <Button
                variant={pkg?.popular ? 'default' : 'outline'}
                size="lg"
                fullWidth
                iconName="Calendar"
                iconPosition="left"
                onClick={() => onSelectPackage(pkg)}
              >
                Select {pkg?.name}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PackageComparison;