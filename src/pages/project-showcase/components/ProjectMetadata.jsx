import React from 'react';
import Icon from '../../../components/AppIcon';

const ProjectMetadata = ({ metadata }) => {
  const metadataItems = [
    { icon: 'Camera', label: 'Camera', value: metadata?.camera },
    { icon: 'Aperture', label: 'Lens', value: metadata?.lens },
    { icon: 'Settings', label: 'Settings', value: metadata?.settings },
    { icon: 'Clock', label: 'Duration', value: metadata?.duration },
    { icon: 'Users', label: 'Team Size', value: metadata?.teamSize },
    { icon: 'MapPin', label: 'Location', value: metadata?.location }
  ];

  return (
    <div className="bg-card rounded-sm p-6 md:p-8 lg:p-10">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-6 md:mb-8">
        Project Details
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {metadataItems?.map((item, index) => (
          <div key={index} className="flex items-start gap-3 md:gap-4">
            <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-sm bg-accent/10 flex items-center justify-center">
              <Icon name={item?.icon} size={20} color="var(--color-accent)" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs md:text-sm text-muted-foreground mb-1">{item?.label}</p>
              <p className="text-sm md:text-base font-medium text-foreground break-words">
                {item?.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectMetadata;