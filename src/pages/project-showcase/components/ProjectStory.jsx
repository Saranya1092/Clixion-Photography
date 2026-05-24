import React from 'react';

const ProjectStory = ({ story }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4 md:mb-6">
        {story?.title}
      </h2>
      <div className="space-y-4 md:space-y-6">
        {story?.paragraphs?.map((paragraph, index) => (
          <p key={index} className="text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>
      {story?.highlights && story?.highlights?.length > 0 && (
        <div className="mt-6 md:mt-8 lg:mt-10 p-6 md:p-8 bg-muted/50 rounded-sm">
          <h3 className="text-lg md:text-xl font-semibold text-foreground mb-4 md:mb-6">
            Project Highlights
          </h3>
          <ul className="space-y-3 md:space-y-4">
            {story?.highlights?.map((highlight, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-accent mt-2" />
                <span className="text-sm md:text-base text-foreground">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ProjectStory;