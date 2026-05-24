import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-12 md:py-16 lg:py-24 px-4 md:px-6 lg:px-8 bg-accent">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl text-accent-foreground mb-4 md:mb-6">
          Ready to Create Something Beautiful?
        </h2>
        <p className="text-base md:text-lg lg:text-xl text-accent-foreground/90 mb-6 md:mb-8 lg:mb-10 leading-relaxed">
          Let's discuss your vision and create photographs that you'll treasure for a lifetime. Whether it's a wedding, portrait session, or commercial project, I'm here to bring your story to life.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center">
          <Button
            variant="secondary"
            size="lg"
            iconName="Calendar"
            iconPosition="left"
            onClick={() => navigate('/contact')}
          >
            Book Consultation
          </Button>
          <Button
            variant="outline"
            size="lg"
            iconName="Image"
            iconPosition="left"
            onClick={() => navigate('/portfolio-gallery')}
            className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground hover:text-accent"
          >
            View Portfolio
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;