import React from 'react';
import Image from '../../../components/AppImage';

const StorySection = () => {
  const storyData = {
    image: "https://images.unsplash.com/photo-1632337161161-f5c9d66394ed",
    imageAlt: "Photographer adjusting professional DSLR camera on tripod in natural outdoor setting with mountains and forest in background during golden hour",
    title: "My Journey",
    story: `Photography found me during a transformative backpacking trip through Southeast Asia in 2015. What started as casual travel snapshots evolved into an obsession with capturing authentic human moments and the interplay of light and shadow.\n\nAfter returning home, I invested in my first professional camera and spent countless hours studying the masters—Ansel Adams, Henri Cartier-Bresson, Annie Leibovitz. Their work taught me that great photography transcends technical perfection; it's about emotional resonance and storytelling.\n\nIn 2017, I left my corporate career to pursue photography full-time. The decision was terrifying but necessary. I started with local portrait sessions, gradually building a portfolio that reflected my artistic vision. Each project taught me something new about light, composition, and most importantly, connecting with people.\n\nToday, I specialize in wedding, portrait, and fine art photography. My approach combines classical techniques with modern sensibilities, always prioritizing authentic moments over posed perfection. Every client becomes part of my extended creative family, and their trust in my vision continues to inspire my growth as an artist.`,
    philosophy: "Every moment deserves exceptional capture. I believe photography is not just about technical excellence—it's about preserving emotions, telling stories, and creating timeless art that resonates across generations."
  };

  return (
    <section className="py-12 md:py-16 lg:py-24 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-2xl md:text-3xl lg:text-4xl text-foreground mb-4 md:mb-6">
              {storyData?.title}
            </h2>
            <div className="space-y-4 md:space-y-6 text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed">
              {storyData?.story?.split('\n\n')?.map((paragraph, index) =>
              <p key={index}>{paragraph}</p>
              )}
            </div>
            <div className="mt-6 md:mt-8 p-4 md:p-6 bg-muted rounded-sm border-l-4 border-accent">
              <p className="text-sm md:text-base lg:text-lg text-foreground italic">
                {storyData?.philosophy}
              </p>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
              <Image
                src={storyData?.image}
                alt={storyData?.imageAlt}
                className="w-full h-full object-cover" />

            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default StorySection;