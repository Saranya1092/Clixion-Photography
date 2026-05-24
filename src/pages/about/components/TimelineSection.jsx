import React from 'react';
import Icon from '../../../components/AppIcon';

const TimelineSection = () => {
  const milestones = [
    {
      id: 1,
      year: "2015",
      title: "The Beginning",
      description: "Discovered passion for photography during Southeast Asia backpacking trip. Captured over 5,000 images across 8 countries, learning to see the world through a lens."
    },
    {
      id: 2,
      year: "2016",
      title: "First Professional Camera",
      description: "Invested in Canon 5D Mark IV and began intensive self-study. Completed online courses from MasterClass and CreativeLive, practicing daily to master technical fundamentals."
    },
    {
      id: 3,
      year: "2017",
      title: "Career Transition",
      description: "Left corporate career to pursue photography full-time. Started with portrait sessions for friends and family, building portfolio and developing signature style."
    },
    {
      id: 4,
      year: "2018",
      title: "First Wedding",
      description: "Photographed first wedding for college friend. The experience revealed my passion for capturing authentic emotions and storytelling through candid moments."
    },
    {
      id: 5,
      year: "2019",
      title: "Studio Launch",
      description: "Opened dedicated studio space in downtown district. Expanded services to include commercial photography and began collaborating with local businesses."
    },
    {
      id: 6,
      year: "2020",
      title: "Award Recognition",
      description: "Received \'Emerging Photographer of the Year\' from Professional Photographers Association. Featured in Photography Monthly magazine\'s annual showcase."
    },
    {
      id: 7,
      year: "2021",
      title: "International Projects",
      description: "Photographed destination weddings in Italy, Greece, and Bali. Expanded client base internationally and developed expertise in diverse cultural celebrations."
    },
    {
      id: 8,
      year: "2022",
      title: "Fine Art Exhibition",
      description: "Held first solo exhibition \'Moments in Time\' at City Gallery. Sold 15 limited edition prints and established presence in fine art photography market."
    },
    {
      id: 9,
      year: "2023",
      title: "Master Certification",
      description: "Achieved Master of Photography certification from Professional Photographers of America. Began mentoring emerging photographers through workshop series."
    },
    {
      id: 10,
      year: "2024",
      title: "Brand Evolution",
      description: "Launched Clixion brand with renewed focus on premium photography experiences. Expanded team to include associate photographers and studio manager."
    },
    {
      id: 11,
      year: "2025",
      title: "Industry Leadership",
      description: "Invited to speak at International Photography Conference. Published article series on modern wedding photography in Professional Photographer magazine."
    },
    {
      id: 12,
      year: "2026",
      title: "Continued Excellence",
      description: "Celebrating 500+ successful projects and countless preserved memories. Committed to pushing creative boundaries while maintaining exceptional client service."
    }
  ];

  return (
    <section className="py-12 md:py-16 lg:py-24 px-4 md:px-6 lg:px-8 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-foreground mb-3 md:mb-4">
            Career Milestones
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            A decade-long journey of growth, learning, and artistic evolution
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-accent transform md:-translate-x-1/2"></div>
          
          <div className="space-y-8 md:space-y-12">
            {milestones?.map((milestone, index) => (
              <div
                key={milestone?.id}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="ml-12 md:ml-0 bg-card p-4 md:p-6 rounded-sm border border-border">
                    <div className="flex items-center gap-2 mb-2 md:mb-3">
                      <span className="text-xl md:text-2xl lg:text-3xl font-bold text-accent">
                        {milestone?.year}
                      </span>
                    </div>
                    <h3 className="text-lg md:text-xl lg:text-2xl text-foreground mb-2 md:mb-3">
                      {milestone?.title}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      {milestone?.description}
                    </p>
                  </div>
                </div>

                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 md:w-12 md:h-12 bg-accent rounded-full flex items-center justify-center border-4 border-muted z-10">
                  <Icon name="Camera" size={16} color="var(--color-accent-foreground)" className="md:w-6 md:h-6" />
                </div>

                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;