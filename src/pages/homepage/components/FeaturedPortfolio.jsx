import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const FeaturedPortfolio = () => {
  const categories = [
  { id: 'all', label: 'All Work', icon: 'Grid3x3' },
  { id: 'wedding', label: 'Weddings', icon: 'Heart' },
  { id: 'portrait', label: 'Portraits', icon: 'User' },
  { id: 'landscape', label: 'Landscapes', icon: 'Mountain' },
  { id: 'commercial', label: 'Commercial', icon: 'Briefcase' }];


  const portfolioItems = [
  {
    id: 1,
    category: 'wedding',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_18328c619-1766246621369.png",
    imageAlt: "Romantic wedding couple sharing intimate moment during first dance in elegant ballroom with crystal chandeliers and warm ambient lighting creating dreamy atmosphere",
    title: "Elegant Garden Wedding",
    location: "Napa Valley, California",
    year: "2025"
  },
  {
    id: 2,
    category: 'portrait',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1cf351cf3-1767809873251.png",
    imageAlt: "Distinguished businessman in charcoal gray three-piece suit with confident posture standing against modern glass office building with city skyline background",
    title: "Executive Portrait Series",
    location: "Manhattan, New York",
    year: "2025"
  },
  {
    id: 3,
    category: 'landscape',
    image: "https://images.unsplash.com/photo-1731512820214-901f23bb6615",
    imageAlt: "Majestic mountain range at dawn with snow-covered peaks reflecting pink and orange sunrise colors over pristine alpine lake surrounded by evergreen forest",
    title: "Alpine Serenity",
    location: "Swiss Alps, Switzerland",
    year: "2024"
  },
  {
    id: 4,
    category: 'commercial',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e6bac9e6-1765063611093.png",
    imageAlt: "Luxury wristwatch product photography with dramatic side lighting highlighting intricate mechanical details against black velvet background with subtle reflections",
    title: "Luxury Watch Campaign",
    location: "Studio, Los Angeles",
    year: "2025"
  },
  {
    id: 5,
    category: 'wedding',
    image: "https://images.unsplash.com/photo-1654259146538-cbedb2d23e3e",
    imageAlt: "Bride and groom walking hand in hand through golden wheat field at sunset with warm backlight creating romantic silhouette and ethereal glow",
    title: "Rustic Countryside Romance",
    location: "Tuscany, Italy",
    year: "2024"
  },
  {
    id: 6,
    category: 'portrait',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d6185dcb-1763301626674.png",
    imageAlt: "Professional headshot of confident young woman with natural smile wearing white blouse against soft gray studio background with professional lighting setup",
    title: "Corporate Headshots",
    location: "San Francisco, California",
    year: "2025"
  }];


  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredItem, setHoveredItem] = useState(null);

  const filteredItems = activeCategory === 'all' ?
  portfolioItems :
  portfolioItems?.filter((item) => item?.category === activeCategory);

  return (
    <section className="py-16 md:py-24 lg:py-32 px-4 md:px-8 lg:px-16 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4 md:mb-6">
            Featured Work
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Portfolio Highlights
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collection of exceptional photography spanning weddings, portraits, landscapes, and commercial projects
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-12 md:mb-16">
          {categories?.map((category) =>
          <button
            key={category?.id}
            onClick={() => setActiveCategory(category?.id)}
            className={`px-4 md:px-6 py-2 md:py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 text-sm md:text-base ${
            activeCategory === category?.id ?
            'bg-accent text-accent-foreground' :
            'bg-background text-muted-foreground hover:bg-muted'}`
            }>

              <Icon name={category?.icon} size={18} />
              <span>{category?.label}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredItems?.map((item) =>
          <div
            key={item?.id}
            className="group relative overflow-hidden rounded-sm cursor-pointer"
            onMouseEnter={() => setHoveredItem(item?.id)}
            onMouseLeave={() => setHoveredItem(null)}>

              <div className="aspect-[3/4] overflow-hidden">
                <Image
                src={item?.image}
                alt={item?.imageAlt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />

              </div>
              <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${
            hoveredItem === item?.id ? 'opacity-100' : 'opacity-0'}`
            }>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform transition-transform duration-300" style={{
                transform: hoveredItem === item?.id ? 'translateY(0)' : 'translateY(20px)'
              }}>
                  <h3 className="text-xl md:text-2xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {item?.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm opacity-90 mb-3">
                    <Icon name="MapPin" size={16} />
                    <span>{item?.location}</span>
                    <span className="mx-2">•</span>
                    <span>{item?.year}</span>
                  </div>
                  <button className="flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all duration-300">
                    <span>View Project</span>
                    <Icon name="ArrowRight" size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="text-center mt-12 md:mt-16">
          <button className="px-6 md:px-8 py-3 md:py-4 bg-accent text-accent-foreground rounded-sm font-medium hover:bg-accent/90 transition-all duration-300 flex items-center gap-2 mx-auto">
            <span>Explore Full Portfolio</span>
            <Icon name="ArrowRight" size={20} />
          </button>
        </div>
      </div>
    </section>);

};

export default FeaturedPortfolio;