import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServiceCard = ({ service, onBookNow }) => {
  return (
    <div className="bg-card rounded-sm border border-border overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={service?.image}
          alt={service?.imageAlt}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4 md:p-6 lg:p-8">
        <div className="flex items-start justify-between mb-3 md:mb-4">
          <div className="flex-1">
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
              {service?.title}
            </h3>
            <p className="text-sm md:text-base text-muted-foreground">
              {service?.subtitle}
            </p>
          </div>
          <div className="ml-4 flex-shrink-0">
            <div className="w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-full bg-accent/10 flex items-center justify-center">
              <Icon name={service?.icon} size={20} color="var(--color-accent)" className="md:w-6 md:h-6 lg:w-7 lg:h-7" />
            </div>
          </div>
        </div>

        <p className="text-sm md:text-base text-foreground/80 mb-4 md:mb-6 line-clamp-3">
          {service?.description}
        </p>

        <div className="space-y-3 md:space-y-4 mb-4 md:mb-6">
          {service?.features?.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <Icon name="Check" size={18} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
              <span className="text-sm md:text-base text-foreground/70">{feature}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-4 md:pt-6 mb-4 md:mb-6">
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
              ${service?.price}
            </span>
            <span className="text-sm md:text-base text-muted-foreground">
              {service?.priceUnit}
            </span>
          </div>
          {service?.priceNote && (
            <p className="text-xs md:text-sm text-muted-foreground">
              {service?.priceNote}
            </p>
          )}
        </div>

        <Button
          variant="default"
          size="lg"
          fullWidth
          iconName="Calendar"
          iconPosition="left"
          onClick={() => onBookNow(service)}
        >
          Book Consultation
        </Button>
      </div>
    </div>
  );
};

export default ServiceCard;