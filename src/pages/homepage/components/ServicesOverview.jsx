import React from 'react';
import Icon from '../../../components/AppIcon';

const ServicesOverview = () => {
  const services = [
    {
      id: 1,
      icon: 'Heart',
      title: 'Wedding Photography',
      description: 'Comprehensive wedding coverage from engagement to reception, capturing every precious moment of your special day with artistic vision and documentary precision.',
      features: ['Full-day coverage', 'Engagement session', 'Online gallery', 'Print rights'],
      price: 'Starting at $3,500'
    },
    {
      id: 2,
      icon: 'User',
      title: 'Portrait Sessions',
      description: 'Professional portraits for individuals, families, and corporate clients. From executive headshots to family milestones, we create images that reflect your authentic self.',
      features: ['Studio or location', 'Wardrobe consultation', 'Professional retouching', 'Digital files'],
      price: 'Starting at $450'
    },
    {
      id: 3,
      icon: 'Briefcase',
      title: 'Commercial Photography',
      description: 'High-impact commercial photography for brands, products, and corporate events. We deliver compelling visuals that elevate your business presence.',
      features: ['Product photography', 'Brand campaigns', 'Event coverage', 'Usage rights'],
      price: 'Custom pricing'
    },
    {
      id: 4,
      icon: 'Mountain',
      title: 'Fine Art Prints',
      description: 'Museum-quality fine art prints available for purchase. Each piece is carefully curated and printed on premium materials for lasting beauty.',
      features: ['Limited editions', 'Multiple sizes', 'Premium materials', 'Certificate of authenticity'],
      price: 'Starting at $250'
    }
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 px-4 md:px-8 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4 md:mb-6">
            Our Services
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Exceptional Photography Services
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            From intimate moments to grand celebrations, we offer comprehensive photography services tailored to your unique needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
          {services?.map((service) => (
            <div
              key={service?.id}
              className="bg-card rounded-sm p-6 md:p-8 lg:p-10 hover:shadow-xl transition-all duration-300 border border-border group"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <Icon name={service?.icon} size={28} color="var(--color-accent)" className="group-hover:text-accent-foreground" />
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3 md:mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                {service?.title}
              </h3>

              <p className="text-sm md:text-base text-muted-foreground mb-6 leading-relaxed">
                {service?.description}
              </p>

              <div className="space-y-3 mb-6">
                {service?.features?.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon name="Check" size={14} color="var(--color-accent)" />
                    </div>
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-border">
                <span className="text-lg md:text-xl font-semibold text-accent">{service?.price}</span>
                <button className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors duration-300 group">
                  <span>Learn More</span>
                  <Icon name="ArrowRight" size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 md:mt-16">
          <button className="px-6 md:px-8 py-3 md:py-4 bg-accent text-accent-foreground rounded-sm font-medium hover:bg-accent/90 transition-all duration-300 flex items-center gap-2 mx-auto">
            <span>View All Services</span>
            <Icon name="ArrowRight" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;