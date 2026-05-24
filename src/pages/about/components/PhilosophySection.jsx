import React from 'react';
import Icon from '../../../components/AppIcon';

const PhilosophySection = () => {
  const philosophyPoints = [
    {
      id: 1,
      icon: "Heart",
      title: "Authentic Moments",
      description: "I believe the most powerful photographs capture genuine emotions, not forced poses. My approach prioritizes natural interactions and real connections over staged perfection."
    },
    {
      id: 2,
      icon: "Eye",
      title: "Artistic Vision",
      description: "Every project is an opportunity to create art. I combine technical expertise with creative storytelling to produce images that transcend simple documentation."
    },
    {
      id: 3,
      icon: "Users",
      title: "Client Partnership",
      description: "Your vision matters. I work collaboratively with clients to understand their story, preferences, and goals, ensuring the final images reflect their unique narrative."
    },
    {
      id: 4,
      icon: "Zap",
      title: "Technical Excellence",
      description: "Professional-grade equipment and post-processing techniques ensure every image meets the highest quality standards. Details matter, and I never compromise on technical execution."
    },
    {
      id: 5,
      icon: "Clock",
      title: "Timeless Quality",
      description: "Trends come and go, but great photography endures. I focus on creating images that will remain beautiful and meaningful decades from now."
    },
    {
      id: 6,
      icon: "Shield",
      title: "Trust & Reliability",
      description: "Your important moments deserve a photographer you can trust. I bring professionalism, punctuality, and consistent excellence to every project."
    }
  ];

  const values = [
    {
      id: 1,
      title: "Integrity",
      description: "Honest communication, transparent pricing, and ethical business practices in every client interaction."
    },
    {
      id: 2,
      title: "Excellence",
      description: "Continuous learning and improvement to deliver the highest quality photography and service experience."
    },
    {
      id: 3,
      title: "Creativity",
      description: "Pushing artistic boundaries while respecting client vision and maintaining professional standards."
    },
    {
      id: 4,
      title: "Respect",
      description: "Honoring client privacy, cultural traditions, and personal preferences throughout the photography process."
    }
  ];

  return (
    <section className="py-12 md:py-16 lg:py-24 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-foreground mb-3 md:mb-4">
            Photography Philosophy
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            The principles and values that guide every project and client relationship
          </p>
        </div>

        <div className="mb-8 md:mb-12 lg:mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            {philosophyPoints?.map((point) => (
              <div key={point?.id} className="bg-card p-4 md:p-6 rounded-sm border border-border">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-accent/10 rounded-sm flex items-center justify-center mb-3 md:mb-4">
                  <Icon name={point?.icon} size={24} color="var(--color-accent)" className="md:w-8 md:h-8" />
                </div>
                <h3 className="text-lg md:text-xl lg:text-2xl text-foreground font-semibold mb-2 md:mb-3">
                  {point?.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {point?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-muted p-6 md:p-8 lg:p-12 rounded-sm">
          <h3 className="text-xl md:text-2xl lg:text-3xl text-foreground mb-6 md:mb-8 text-center">
            Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
            {values?.map((value) => (
              <div key={value?.id} className="flex gap-3 md:gap-4">
                <div className="flex-shrink-0">
                  <Icon name="CheckCircle" size={20} color="var(--color-accent)" className="md:w-6 md:h-6" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-base md:text-lg lg:text-xl text-foreground font-semibold mb-1 md:mb-2">
                    {value?.title}
                  </h4>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {value?.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 md:mt-12 lg:mt-16 text-center">
          <div className="max-w-3xl mx-auto bg-card p-6 md:p-8 lg:p-12 rounded-sm border-2 border-accent">
            <Icon name="Quote" size={32} color="var(--color-accent)" className="mx-auto mb-4 md:mb-6 md:w-12 md:h-12" />
            <p className="text-lg md:text-xl lg:text-2xl text-foreground italic mb-4 md:mb-6 leading-relaxed">
              "Photography is not just about capturing what you see—it's about revealing what you feel. Every image should tell a story that resonates long after the moment has passed."
            </p>
            <p className="text-sm md:text-base text-muted-foreground">— Personal Photography Manifesto</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;