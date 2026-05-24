import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialsSection = () => {
  const testimonials = [
  {
    id: 1,
    name: "Sarah & Michael Thompson",
    role: "Wedding Clients",
    image: "https://images.unsplash.com/photo-1600644789415-111356c94db7",
    imageAlt: "Happy couple in formal wedding attire smiling warmly at camera with natural outdoor background and soft lighting",
    rating: 5,
    text: "Choosing Clixion for our wedding was the best decision we made. Every photo captured the genuine emotion and joy of our day. The attention to detail and artistic vision exceeded our expectations. We\'ll treasure these memories forever.",
    project: "Destination Wedding - Tuscany, Italy"
  },
  {
    id: 2,
    name: "Jennifer Martinez",
    role: "Corporate Client",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bfabbcd0-1763300210121.png",
    imageAlt: "Professional businesswoman with confident smile wearing navy blazer in modern office setting with natural window light",
    rating: 5,
    text: "Our company needed professional headshots for 50+ employees, and Clixion delivered exceptional results. The process was efficient, the team was professional, and every photo perfectly captured each person's personality while maintaining brand consistency.",
    project: "Corporate Headshots - Tech Startup"
  },
  {
    id: 3,
    name: "David Chen",
    role: "Portrait Client",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_11c7424ee-1763299413847.png",
    imageAlt: "Young professional man with warm smile wearing casual button-down shirt against neutral background with soft studio lighting",
    rating: 5,
    text: "I needed updated professional portraits for my consulting business. The session was comfortable and fun, and the final images were stunning. The photographer's guidance on posing and expression made all the difference.",
    project: "Professional Portrait Session"
  },
  {
    id: 4,
    name: "Emily & James Rodriguez",
    role: "Engagement Clients",
    image: "https://images.unsplash.com/photo-1584819760819-167e010276ef",
    imageAlt: "Engaged couple embracing and laughing together in golden hour sunlight with scenic mountain landscape background",
    rating: 5,
    text: "Our engagement photos are absolutely breathtaking. The photographer found the most beautiful locations and captured our love story perfectly. We can't wait to work together again for our wedding!",
    project: "Engagement Session - Mountain Retreat"
  },
  {
    id: 5,
    name: "Amanda Foster",
    role: "Family Portrait Client",
    image: "https://images.unsplash.com/photo-1711275041227-78f1a239471a",
    imageAlt: "Smiling mother with warm expression wearing casual sweater in natural outdoor setting with soft afternoon lighting",
    rating: 5,
    text: "Getting three young children to cooperate for photos seemed impossible, but Clixion made it effortless. The patience and creativity resulted in beautiful family portraits we'll cherish for generations.",
    project: "Extended Family Portrait Session"
  },
  {
    id: 6,
    name: "Robert & Lisa Anderson",
    role: "Anniversary Clients",
    image: "https://images.unsplash.com/photo-1715761103988-8e7252f2261a",
    imageAlt: "Mature couple in elegant formal attire smiling lovingly at each other in romantic garden setting with natural lighting",
    rating: 5,
    text: "For our 25th anniversary, we wanted photos that captured our enduring love. The photographer's artistic vision and technical skill created images that are both timeless and contemporary. Absolutely worth every penny.",
    project: "Anniversary Portrait Session"
  }];


  return (
    <section className="py-12 md:py-16 lg:py-24 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-foreground mb-3 md:mb-4">
            Client Testimonials
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from clients who trusted us to capture their most important moments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {testimonials?.map((testimonial) =>
          <div key={testimonial?.id} className="bg-card p-4 md:p-6 rounded-sm border border-border flex flex-col">
              <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                  src={testimonial?.image}
                  alt={testimonial?.imageAlt}
                  className="w-full h-full object-cover" />

                </div>
                <div className="min-w-0">
                  <h4 className="text-base md:text-lg text-foreground font-semibold">
                    {testimonial?.name}
                  </h4>
                  <p className="text-xs md:text-sm text-muted-foreground">{testimonial?.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-3 md:mb-4">
                {[...Array(testimonial?.rating)]?.map((_, index) =>
              <Icon key={index} name="Star" size={16} color="var(--color-accent)" className="fill-current" />
              )}
              </div>

              <p className="text-sm md:text-base text-muted-foreground mb-3 md:mb-4 flex-grow leading-relaxed">
                "{testimonial?.text}"
              </p>

              <div className="pt-3 md:pt-4 border-t border-border">
                <p className="text-xs md:text-sm text-accent">{testimonial?.project}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default TestimonialsSection;