import React from 'react';
import Icon from '../../../components/AppIcon';

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="bg-card rounded-sm border border-border p-6 md:p-8 lg:p-10 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-start gap-4 mb-4 md:mb-6">
        <img
          src={testimonial?.clientImage}
          alt={testimonial?.clientImageAlt}
          className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full object-cover flex-shrink-0"
        />
        <div className="flex-1">
          <h4 className="text-lg md:text-xl font-bold text-foreground mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
            {testimonial?.clientName}
          </h4>
          <p className="text-sm md:text-base text-muted-foreground mb-2">
            {testimonial?.service}
          </p>
          <div className="flex items-center gap-1">
            {[...Array(5)]?.map((_, index) => (
              <Icon
                key={index}
                name="Star"
                size={16}
                color={index < testimonial?.rating ? 'var(--color-accent)' : 'var(--color-muted-foreground)'}
                className="fill-current"
              />
            ))}
          </div>
        </div>
      </div>
      <p className="text-sm md:text-base text-foreground/80 mb-4 md:mb-6 italic">
        "{testimonial?.quote}"
      </p>
      {testimonial?.beforeAfter && (
        <div className="grid grid-cols-2 gap-3 md:gap-4 mb-4 md:mb-6">
          <div>
            <p className="text-xs md:text-sm text-muted-foreground mb-2">Before</p>
            <img
              src={testimonial?.beforeAfter?.before}
              alt={testimonial?.beforeAfter?.beforeAlt}
              className="w-full aspect-[4/3] object-cover rounded-sm"
            />
          </div>
          <div>
            <p className="text-xs md:text-sm text-muted-foreground mb-2">After</p>
            <img
              src={testimonial?.beforeAfter?.after}
              alt={testimonial?.beforeAfter?.afterAlt}
              className="w-full aspect-[4/3] object-cover rounded-sm"
            />
          </div>
        </div>
      )}
      <div className="flex items-center justify-between text-xs md:text-sm text-muted-foreground">
        <span>{testimonial?.date}</span>
        <div className="flex items-center gap-1">
          <Icon name="CheckCircle" size={14} color="var(--color-success)" />
          <span>Verified Client</span>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;