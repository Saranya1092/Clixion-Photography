import React from 'react';
import Icon from '../../../components/AppIcon';

const AwardsSection = () => {
  const awards = [
    {
      id: 1,
      year: "2025",
      title: "International Photography Awards",
      category: "Wedding Photographer of the Year - Gold",
      organization: "International Photography Awards",
      icon: "Award"
    },
    {
      id: 2,
      year: "2024",
      title: "Professional Photographers of America",
      category: "Master of Photography Certification",
      organization: "PPA",
      icon: "Medal"
    },
    {
      id: 3,
      year: "2024",
      title: "Wedding & Portrait Photographers International",
      category: "Platinum Award - Portrait Excellence",
      organization: "WPPI",
      icon: "Trophy"
    },
    {
      id: 4,
      year: "2023",
      title: "The Knot Best of Weddings",
      category: "Hall of Fame - 5 Consecutive Years",
      organization: "The Knot",
      icon: "Star"
    },
    {
      id: 5,
      year: "2022",
      title: "Photography Monthly Magazine",
      category: "Featured Artist - Annual Showcase",
      organization: "Photography Monthly",
      icon: "BookOpen"
    },
    {
      id: 6,
      year: "2020",
      title: "Professional Photographers Association",
      category: "Emerging Photographer of the Year",
      organization: "PPA Regional",
      icon: "Award"
    }
  ];

  const certifications = [
    {
      id: 1,
      name: "Certified Professional Photographer",
      organization: "Professional Photographers of America",
      year: "2021"
    },
    {
      id: 2,
      name: "Master of Photography",
      organization: "Professional Photographers of America",
      year: "2024"
    },
    {
      id: 3,
      name: "Wedding & Portrait Photography Specialist",
      organization: "WPPI",
      year: "2022"
    },
    {
      id: 4,
      name: "Adobe Certified Professional",
      organization: "Adobe Systems",
      year: "2020"
    }
  ];

  const publications = [
    {
      id: 1,
      title: "Modern Wedding Photography Techniques",
      publication: "Professional Photographer Magazine",
      date: "January 2025",
      type: "Feature Article"
    },
    {
      id: 2,
      title: "Capturing Authentic Moments",
      publication: "Photography Monthly",
      date: "September 2024",
      type: "Cover Story"
    },
    {
      id: 3,
      title: "The Art of Natural Light Portraits",
      publication: "Digital Photo Pro",
      date: "June 2023",
      type: "Technical Guide"
    },
    {
      id: 4,
      title: "Building a Sustainable Photography Business",
      publication: "Rangefinder Magazine",
      date: "March 2023",
      type: "Business Feature"
    }
  ];

  return (
    <section className="py-12 md:py-16 lg:py-24 px-4 md:px-6 lg:px-8 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-foreground mb-3 md:mb-4">
            Awards & Recognition
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Industry recognition and professional achievements that validate our commitment to excellence
          </p>
        </div>

        <div className="space-y-8 md:space-y-12 lg:space-y-16">
          <div>
            <h3 className="text-xl md:text-2xl lg:text-3xl text-foreground mb-4 md:mb-6 lg:mb-8">
              Major Awards
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {awards?.map((award) => (
                <div key={award?.id} className="bg-card p-4 md:p-6 rounded-sm border border-border">
                  <div className="flex items-start gap-3 md:gap-4 mb-3 md:mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-sm flex items-center justify-center flex-shrink-0">
                      <Icon name={award?.icon} size={20} color="var(--color-accent)" className="md:w-6 md:h-6" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs md:text-sm text-accent font-semibold">{award?.year}</span>
                    </div>
                  </div>
                  <h4 className="text-base md:text-lg lg:text-xl text-foreground font-semibold mb-2">
                    {award?.title}
                  </h4>
                  <p className="text-sm md:text-base text-muted-foreground mb-2">{award?.category}</p>
                  <p className="text-xs md:text-sm text-muted-foreground">{award?.organization}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl md:text-2xl lg:text-3xl text-foreground mb-4 md:mb-6 lg:mb-8">
              Professional Certifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {certifications?.map((cert) => (
                <div key={cert?.id} className="bg-card p-4 md:p-6 rounded-sm border border-border flex items-start gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Icon name="BadgeCheck" size={20} color="var(--color-accent)" className="md:w-6 md:h-6" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-base md:text-lg lg:text-xl text-foreground font-semibold mb-1 md:mb-2">
                      {cert?.name}
                    </h4>
                    <p className="text-sm md:text-base text-muted-foreground mb-1">{cert?.organization}</p>
                    <p className="text-xs md:text-sm text-accent">{cert?.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl md:text-2xl lg:text-3xl text-foreground mb-4 md:mb-6 lg:mb-8">
              Featured Publications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {publications?.map((pub) => (
                <div key={pub?.id} className="bg-card p-4 md:p-6 rounded-sm border border-border">
                  <div className="flex items-start justify-between gap-3 mb-2 md:mb-3">
                    <h4 className="text-base md:text-lg lg:text-xl text-foreground font-semibold">
                      {pub?.title}
                    </h4>
                    <span className="text-xs md:text-sm text-accent whitespace-nowrap">{pub?.type}</span>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground mb-1">{pub?.publication}</p>
                  <p className="text-xs md:text-sm text-muted-foreground">{pub?.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;