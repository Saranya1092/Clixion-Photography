import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const IntroductionSection = () => {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-4 md:px-8 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1668461152370-d6dff0ab023b"
                alt="Professional photographer holding vintage camera with confident smile wearing casual denim shirt in natural outdoor setting with soft afternoon lighting"
                className="w-full h-full object-cover" />

            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 bg-accent rounded-sm flex items-center justify-center">
              <div className="text-center text-accent-foreground">
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                  10+
                </div>
                <div className="text-xs md:text-sm font-medium mt-1">Years Experience</div>
              </div>
            </div>
          </div>

          <div>
            <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4 md:mb-6">
              About Clixion
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Where Every Moment Deserves Exceptional Capture
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8 leading-relaxed">
              At Clixion, we believe photography is more than just capturing images—it's about preserving emotions, telling stories, and creating timeless memories that transcend generations. With over a decade of experience, we've mastered the art of combining technical precision with artistic vision.
            </p>
            <p className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8 leading-relaxed">
              Our approach blends museum-quality presentation with modern storytelling techniques, ensuring every photograph reflects the authenticity and beauty of your unique moments. From intimate weddings to corporate portraits, we treat each project as a masterpiece in the making.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-10">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="Award" size={20} color="var(--color-accent)" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1 text-sm md:text-base">Award-Winning</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">Recognized excellence in photography</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="Users" size={20} color="var(--color-accent)" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1 text-sm md:text-base">500+ Happy Clients</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">Trusted by couples and businesses</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="Camera" size={20} color="var(--color-accent)" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1 text-sm md:text-base">Premium Equipment</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">State-of-the-art photography gear</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="Heart" size={20} color="var(--color-accent)" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1 text-sm md:text-base">Passion-Driven</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">Every shot crafted with love</p>
                </div>
              </div>
            </div>

            <button className="px-6 md:px-8 py-3 md:py-4 bg-accent text-accent-foreground rounded-sm font-medium hover:bg-accent/90 transition-all duration-300 flex items-center gap-2">
              <span>Learn More About Us</span>
              <Icon name="ArrowRight" size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>);

};

export default IntroductionSection;