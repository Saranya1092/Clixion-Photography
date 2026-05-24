import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TestimonialsSection = () => {
  const testimonials = [
  {
    id: 1,
    name: "Sarah & Michael Thompson",
    role: "Wedding Clients",
    image: "https://images.unsplash.com/photo-1632865999205-f4d950a6c25e",
    imageAlt: "Happy newlywed couple smiling warmly at camera in elegant wedding attire with bride in white lace dress and groom in navy suit against soft bokeh background",
    rating: 5,
    text: "Clixion captured our wedding day with such artistry and professionalism. Every photo tells a story, and we're absolutely thrilled with the results. The attention to detail and ability to capture genuine emotions is unmatched. We'll treasure these memories forever.",
    location: "Napa Valley Wedding, 2025"
  },
  {
    id: 2,
    name: "Jennifer Martinez",
    role: "Corporate Client",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bfabbcd0-1763300210121.png",
    imageAlt: "Professional businesswoman with confident smile wearing navy blazer and white blouse in modern office setting with natural window lighting",
    rating: 5,
    text: "The executive portraits exceeded all expectations. The photographer made me feel comfortable and confident throughout the session. The final images perfectly capture my professional brand while maintaining authenticity. Highly recommend for corporate photography needs.",
    location: "Corporate Headshots, 2025"
  },
  {
    id: 3,
    name: "David Chen",
    role: "Commercial Client",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_183fc715d-1763301362797.png",
    imageAlt: "Asian businessman in charcoal suit with warm professional smile standing in modern glass office building with city skyline visible through windows",
    rating: 5,
    text: "Working with Clixion on our product campaign was exceptional. The creative vision and technical expertise resulted in stunning images that elevated our brand. The professionalism and turnaround time were impressive. Will definitely collaborate again.",
    location: "Product Campaign, 2024"
  }];


  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials?.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
  };

  return (
    <section className="py-16 md:py-24 lg:py-32 px-4 md:px-8 lg:px-16 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4 md:mb-6">
            Client Stories
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            What Our Clients Say
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it—hear from the clients who've trusted us with their most precious moments
          </p>
        </div>

        <div className="relative">
          <div className="bg-background rounded-sm p-8 md:p-12 lg:p-16 shadow-lg">
            <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-12">
              <div className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden flex-shrink-0 border-4 border-accent">
                <Image
                  src={testimonials?.[currentIndex]?.image}
                  alt={testimonials?.[currentIndex]?.imageAlt}
                  className="w-full h-full object-cover" />

              </div>

              <div className="flex-1 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-1 mb-4">
                  {[...Array(testimonials?.[currentIndex]?.rating)]?.map((_, i) =>
                  <Icon key={i} name="Star" size={20} color="var(--color-accent)" className="fill-current" />
                  )}
                </div>

                <p className="text-base md:text-lg lg:text-xl text-foreground mb-6 md:mb-8 leading-relaxed italic">
                  "{testimonials?.[currentIndex]?.text}"
                </p>

                <div>
                  <h4 className="text-lg md:text-xl font-bold text-foreground mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {testimonials?.[currentIndex]?.name}
                  </h4>
                  <p className="text-sm md:text-base text-muted-foreground mb-1">
                    {testimonials?.[currentIndex]?.role}
                  </p>
                  <p className="text-xs md:text-sm text-accent">
                    {testimonials?.[currentIndex]?.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 w-12 h-12 md:w-14 md:h-14 bg-accent rounded-full flex items-center justify-center hover:bg-accent/90 transition-all duration-300 shadow-lg"
            aria-label="Previous testimonial">

            <Icon name="ChevronLeft" size={24} color="var(--color-accent-foreground)" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 w-12 h-12 md:w-14 md:h-14 bg-accent rounded-full flex items-center justify-center hover:bg-accent/90 transition-all duration-300 shadow-lg"
            aria-label="Next testimonial">

            <Icon name="ChevronRight" size={24} color="var(--color-accent-foreground)" />
          </button>

          <div className="flex items-center justify-center gap-3 mt-8 md:mt-12">
            {testimonials?.map((_, index) =>
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`transition-all duration-300 rounded-full ${
              index === currentIndex ?
              'w-12 md:w-16 h-2 bg-accent' : 'w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'}`
              }
              aria-label={`Go to testimonial ${index + 1}`} />

            )}
          </div>
        </div>
      </div>
    </section>);

};

export default TestimonialsSection;