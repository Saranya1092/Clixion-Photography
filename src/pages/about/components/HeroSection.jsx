import React from 'react';
import Image from '../../../components/AppImage';

const HeroSection = () => {
  const heroData = {
    image: "https://images.unsplash.com/photo-1617361720119-3f12a0f81e2e",
    imageAlt: "Professional photographer in black clothing holding vintage film camera standing in golden hour sunlight with urban architecture background",
    title: "Capturing Moments That Matter",
    subtitle: "Where Artistry Meets Reliability"
  };

  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] lg:h-[85vh] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={heroData?.image}
          alt={heroData?.imageAlt}
          className="w-full h-full object-cover" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
      </div>
      <div className="relative h-full flex flex-col items-center justify-center px-4 md:px-6 lg:px-8 text-center">
        <h1 className="text-3xl md:text-5xl lg:text-6xl text-white mb-4 md:mb-6 max-w-4xl">
          {heroData?.title}
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl text-gray-200 max-w-2xl">
          {heroData?.subtitle}
        </p>
      </div>
    </section>);

};

export default HeroSection;