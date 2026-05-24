import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ClientTestimonial = ({ testimonial }) => {
  return (
    <div className="bg-card rounded-sm p-6 md:p-8 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-center mb-6 md:mb-8">
          <Icon name="Quote" size={48} color="var(--color-accent)" className="opacity-50" />
        </div>
        <blockquote className="text-lg md:text-xl lg:text-2xl text-foreground text-center mb-6 md:mb-8 lg:mb-10 leading-relaxed">
          "{testimonial?.quote}"
        </blockquote>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden flex-shrink-0">
            <Image
              src={testimonial?.clientImage}
              alt={testimonial?.clientImageAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-base md:text-lg font-semibold text-foreground">
              {testimonial?.clientName}
            </p>
            <p className="text-sm md:text-base text-muted-foreground">
              {testimonial?.clientRole}
            </p>
          </div>
        </div>
        {testimonial?.rating && (
          <div className="flex justify-center gap-1 mt-6 md:mt-8">
            {[...Array(5)]?.map((_, index) => (
              <Icon
                key={index}
                name={index < testimonial?.rating ? 'Star' : 'Star'}
                size={20}
                color={index < testimonial?.rating ? 'var(--color-accent)' : 'var(--color-muted)'}
                className={index < testimonial?.rating ? 'fill-current' : ''}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientTestimonial;