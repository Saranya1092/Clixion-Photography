import React, { useState, useEffect } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const HeroGallery = () => {
  const heroImages = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1502955422409-06e43fd3eff3",
    imageAlt: "Elegant bride in flowing white wedding dress standing in golden sunset light with dramatic veil flowing in wind against mountain landscape background",
    title: "Timeless Wedding Moments",
    subtitle: "Capturing love stories that last forever"
  },
  {
    id: 2,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_141b6fda2-1763295319855.png",
    imageAlt: "Professional corporate headshot of confident businesswoman with warm smile wearing navy blazer against neutral gray studio background with soft lighting",
    title: "Professional Portraits",
    subtitle: "Elevating your professional presence"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1672357867665-4e4f7392edce",
    imageAlt: "Breathtaking mountain landscape at sunrise with snow-capped peaks reflecting golden light over misty valley with pine forest in foreground",
    title: "Nature\'s Masterpieces",
    subtitle: "Where earth meets artistry"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1544265896-57cbc38e0e20",
    imageAlt: "Romantic couple embracing during golden hour engagement session in urban setting with warm sunset glow and bokeh city lights in background",
    title: "Engagement Stories",
    subtitle: "The beginning of your forever"
  }];


  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages?.length);
      setIsTransitioning(false);
    }, 500);
  };

  const handlePrev = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + heroImages?.length) % heroImages?.length);
      setIsTransitioning(false);
    }, 500);
  };

  const handleDotClick = (index) => {
    if (index !== currentIndex) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex(index);
        setIsTransitioning(false);
      }, 500);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div className={`absolute inset-0 transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
        <Image
          src={heroImages?.[currentIndex]?.image}
          alt={heroImages?.[currentIndex]?.imageAlt}
          className="w-full h-full object-cover" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center px-4 md:px-8 lg:px-16">
        <div className={`text-center text-white max-w-4xl transition-all duration-500 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 lg:mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
            {heroImages?.[currentIndex]?.title}
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 lg:mb-10 opacity-90">
            {heroImages?.[currentIndex]?.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-6 md:px-8 py-3 md:py-4 bg-accent text-accent-foreground rounded-sm font-medium hover:bg-accent/90 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center">
              <span>View Portfolio</span>
              <Icon name="ArrowRight" size={20} />
            </button>
            <button className="px-6 md:px-8 py-3 md:py-4 bg-transparent border-2 border-white text-white rounded-sm font-medium hover:bg-white hover:text-foreground transition-all duration-300 w-full sm:w-auto">
              Book Consultation
            </button>
          </div>
        </div>
      </div>
      <button
        onClick={handlePrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 z-10"
        aria-label="Previous image">

        <Icon name="ChevronLeft" size={24} color="white" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 z-10"
        aria-label="Next image">

        <Icon name="ChevronRight" size={24} color="white" />
      </button>
      <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-3 z-10">
        {heroImages?.map((_, index) =>
        <button
          key={index}
          onClick={() => handleDotClick(index)}
          className={`transition-all duration-300 rounded-full ${
          index === currentIndex ?
          'w-12 md:w-16 h-2 bg-accent' : 'w-2 h-2 bg-white/50 hover:bg-white/70'}`
          }
          aria-label={`Go to slide ${index + 1}`} />

        )}
      </div>
    </div>);

};

export default HeroGallery;