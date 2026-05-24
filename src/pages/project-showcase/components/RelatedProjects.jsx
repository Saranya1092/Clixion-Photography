import React from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RelatedProjects = ({ projects }) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 md:space-y-8">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground text-center">
        Related Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {projects?.map((project, index) => (
          <div
            key={index}
            className="group cursor-pointer"
            onClick={() => navigate('/project-showcase')}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-3 md:mb-4">
              <Image
                src={project?.image}
                alt={project?.imageAlt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
              <div className="absolute top-3 left-3 md:top-4 md:left-4">
                <span className="px-2 py-1 md:px-3 md:py-1.5 bg-accent text-accent-foreground text-xs md:text-sm font-medium rounded-sm">
                  {project?.category}
                </span>
              </div>
            </div>
            <h3 className="text-base md:text-lg font-semibold text-foreground mb-1 md:mb-2 group-hover:text-accent transition-colors duration-300">
              {project?.title}
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">
              {project?.description}
            </p>
          </div>
        ))}
      </div>
      <div className="flex justify-center pt-4 md:pt-6">
        <Button
          variant="outline"
          size="lg"
          iconName="Grid"
          iconPosition="left"
          onClick={() => navigate('/portfolio-gallery')}
        >
          View All Projects
        </Button>
      </div>
    </div>
  );
};

export default RelatedProjects;