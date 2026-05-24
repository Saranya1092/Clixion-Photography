import React from 'react';
import Icon from '../../../components/AppIcon';

const CallToAction = () => {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-4 md:px-8 lg:px-16 bg-accent">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-accent-foreground mb-4 md:mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
          Ready to Create Timeless Memories?
        </h2>
        <p className="text-base md:text-lg lg:text-xl text-accent-foreground/90 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed">
          Let's discuss your photography needs and create something extraordinary together. Book your complimentary consultation today and discover how we can bring your vision to life.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 mb-12 md:mb-16">
          <button className="px-6 md:px-10 py-3 md:py-4 bg-accent-foreground text-accent rounded-sm font-medium hover:bg-accent-foreground/90 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center text-sm md:text-base">
            <Icon name="Calendar" size={20} />
            <span>Book Consultation</span>
          </button>
          <button className="px-6 md:px-10 py-3 md:py-4 bg-transparent border-2 border-accent-foreground text-accent-foreground rounded-sm font-medium hover:bg-accent-foreground hover:text-accent transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center text-sm md:text-base">
            <Icon name="Phone" size={20} />
            <span>Call Us Now</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-accent-foreground/10 rounded-full flex items-center justify-center mb-4">
              <Icon name="Mail" size={28} color="var(--color-accent-foreground)" />
            </div>
            <h3 className="text-base md:text-lg font-semibold text-accent-foreground mb-2">Email Us</h3>
            <p className="text-sm md:text-base text-accent-foreground/80">hello@clixion.com</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-accent-foreground/10 rounded-full flex items-center justify-center mb-4">
              <Icon name="Phone" size={28} color="var(--color-accent-foreground)" />
            </div>
            <h3 className="text-base md:text-lg font-semibold text-accent-foreground mb-2">Call Us</h3>
            <p className="text-sm md:text-base text-accent-foreground/80">+1 (555) 123-4567</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-accent-foreground/10 rounded-full flex items-center justify-center mb-4">
              <Icon name="MapPin" size={28} color="var(--color-accent-foreground)" />
            </div>
            <h3 className="text-base md:text-lg font-semibold text-accent-foreground mb-2">Visit Studio</h3>
            <p className="text-sm md:text-base text-accent-foreground/80">San Francisco, CA</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;