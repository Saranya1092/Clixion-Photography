import React from 'react';
import Image from '../../../components/AppImage';

const ProjectHero = ({ project }) => {
  return (
    <div className="relative w-full h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden">
      <Image
        src={project?.heroImage}
        alt={project?.heroImageAlt}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 lg:p-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-3 md:mb-4">
            <span className="px-3 py-1 md:px-4 md:py-1.5 bg-accent/90 text-accent-foreground text-xs md:text-sm font-medium rounded-sm">
              {project?.category}
            </span>
            <span className="text-white/80 text-xs md:text-sm">{project?.location}</span>
            <span className="text-white/60 text-xs md:text-sm">•</span>
            <span className="text-white/80 text-xs md:text-sm">{project?.date}</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 md:mb-3">
            {project?.title}
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-white/90 max-w-3xl">
            {project?.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProjectHero;