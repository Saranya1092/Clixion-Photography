import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import FilterBar from './components/FilterBar';
import BreadcrumbNav from './components/BreadcrumbNav';
import GalleryGrid from './components/GalleryGrid';
import Lightbox from './components/Lightbox';
import StatsBar from './components/StatsBar';
import KSDC1 from '../../assets/images/Events/Portrait/KSDC1.jpg';
import KSDC2 from '../../assets/images/Events/Portrait/KSDC2.jpg';
import KSDC3 from '../../assets/images/Events/Portrait/KSDC3.jpg';
import KSDC4 from '../../assets/images/Events/Portrait/KSDC4.jpg';
import KSDC5 from '../../assets/images/Events/Portrait/KSDC5.jpg';
import KSDC6 from '../../assets/images/Events/Commercial/KSDC6.jpg';
import KSDC7 from '../../assets/images/Events/Commercial/KSDC7.jpg';
import KSDC8V2 from '../../assets/images/Events/Commercial/KSDC8V2.png';
import KSDC8 from '../../assets/images/Events/Landscape/KSDC8.jpg';
import KSDC9 from '../../assets/images/Events/Landscape/KSDC9.jpg';
import KSDC10 from '../../assets/images/Events/Landscape/KSDC10.jpg';
import KSDC11 from '../../assets/images/Events/Landscape/KSDC11.jpg';
import KSDC12 from '../../assets/images/Events/Landscape/KSDC12.jpg';
import KSDC13 from '../../assets/images/Events/Landscape/KSDC13.jpg';
import KSDC14 from '../../assets/images/Events/Landscape/KSDC14.jpg';
import KSDC15 from '../../assets/images/Events/Landscape/KSDC15.jpg';
import KSDC16 from '../../assets/images/Events/Landscape/KSDC16.jpg';
import KSDC17 from '../../assets/images/Events/Landscape/KSDC17.jpg';
import KSDC18 from '../../assets/images/Events/Landscape/KSDC18.jpg';
import KSDC19 from '../../assets/images/Events/Landscape/KSDC19.jpg';
import KSDC20 from '../../assets/images/Events/Landscape/KSDC20.jpg';
import KSDC21 from '../../assets/images/Events/Landscape/KSDC21.jpg';
import KSDC22 from '../../assets/images/Events/Landscape/KSDC22.jpg';
import KSDC23 from '../../assets/images/Events/Landscape/KSDC23.jpg';
import KSDC24 from '../../assets/images/Events/Landscape/KSDC24.jpg';
import KSDC25 from '../../assets/images/Events/Landscape/KSDC25.jpg';
import KSDC26 from '../../assets/images/Events/Wedding/KSDC26.jpg';
import KSDC27 from '../../assets/images/Events/Wedding/KSDC27.jpg';
import KSDC28 from '../../assets/images/Events/Wedding/KSDC28.jpg';
import KSDC29 from '../../assets/images/Events/Wedding/KSDC29.jpg';
import KSDC30 from '../../assets/images/Events/Wedding/KSDC30.jpg';
import KSDC31 from '../../assets/images/Events/Wedding/KSDC31.jpg';
import KSDC32 from '../../assets/images/Events/Wedding/KSDC32.png';
import IMG1 from '../../assets/images/Events/Fine Art/IMG1.jpg';
import IMG2 from '../../assets/images/Events/Fine Art/IMG2.jpg';
import IMG3 from '../../assets/images/Events/Fine Art/IMG3.jpg';
import IMG4 from '../../assets/images/Events/Fine Art/IMG4.jpg';
import IMG5 from '../../assets/images/Events/Fine Art/IMG5.jpg';
import IMG6 from '../../assets/images/Events/Fine Art/IMG6.jpg';
import IMG7 from '../../assets/images/Events/Fine Art/IMG7.jpeg';
import IMG8 from '../../assets/images/Events/Fine Art/IMG8.jpeg';
import IMG9 from '../../assets/images/Events/Fine Art/IMG9.jpeg';
import IMG10 from '../../assets/images/Events/Fine Art/IMG10.jpeg';
import IMG11 from '../../assets/images/Events/Fine Art/IMG11.jpeg';
import IMG12 from '../../assets/images/Events/Fine Art/IMG12.jpeg';
import IMG13 from '../../assets/images/Events/Fine Art/IMG13.jpeg';
import IMG14 from '../../assets/images/Events/Fine Art/IMG14.jpeg';
import IMG15 from '../../assets/images/Events/Fine Art/IMG15.jpeg';
import IMG16 from '../../assets/images/Events/Fine Art/IMG16.jpeg';
import IMG17 from '../../assets/images/Events/Fine Art/IMG17.jpeg';
import IMG18 from '../../assets/images/Events/Fine Art/IMG18.jpg';
import IMG19 from '../../assets/images/Events/Fine Art/IMG19.jpg';
import IMG_0083 from '../../assets/images/Events/Fine Art/IMG_0083.jpeg';
import IMG_0088 from '../../assets/images/Events/Fine Art/IMG_0088.jpeg';
import IMG_0481 from '../../assets/images/Events/Fine Art/IMG_0481.jpeg';
import IMG_0483 from '../../assets/images/Events/Fine Art/IMG_0483.jpeg';
import IMG_0780 from '../../assets/images/Events/Fine Art/IMG_0780.jpeg';
import IMG_0782 from '../../assets/images/Events/Fine Art/IMG_0782.jpeg';
import IMG_0783 from '../../assets/images/Events/Fine Art/IMG_0783.jpeg';
import IMG_0784 from '../../assets/images/Events/Fine Art/IMG_0784.jpeg';
import IMG_0785 from '../../assets/images/Events/Fine Art/IMG_0785.jpeg';
import IMG_1404 from '../../assets/images/Events/Fine Art/IMG_1404.jpeg';
import IMG_1405 from '../../assets/images/Events/Fine Art/IMG_1405.jpeg';
import IMG_1409 from '../../assets/images/Events/Fine Art/IMG_1409.jpeg';
import IMG_1411 from '../../assets/images/Events/Fine Art/IMG_1411.jpeg';
import IMG_1412 from '../../assets/images/Events/Fine Art/IMG_1412.jpeg';
import IMG_1461 from '../../assets/images/Events/Fine Art/IMG_1461.jpeg';
import IMG_1465 from '../../assets/images/Events/Fine Art/IMG_1465.jpeg';
import IMG_1466 from '../../assets/images/Events/Fine Art/IMG_1466.jpeg';
import IMG_1469 from '../../assets/images/Events/Fine Art/IMG_1469.jpeg';
import IMG_1470 from '../../assets/images/Events/Fine Art/IMG_1470.jpeg';
import IMG_1473 from '../../assets/images/Events/Fine Art/IMG_1473.jpeg';
import IMG_1475 from '../../assets/images/Events/Fine Art/IMG_1475.jpeg';
import IMG_1477 from '../../assets/images/Events/Fine Art/IMG_1477.jpeg';
import IMG_2250 from '../../assets/images/Events/Fine Art/IMG_2250.jpg';
import IMG_2251 from '../../assets/images/Events/Fine Art/IMG_2251.jpg';
import IMG_2252 from '../../assets/images/Events/Fine Art/IMG_2252.jpg';

const PortfolioGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSort, setSelectedSort] = useState('recent');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [favorites, setFavorites] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [viewStartTime] = useState(Date.now());
  const [viewTime, setViewTime] = useState('0m 0s');

  const portfolioImages = [
    { id: 1, src: KSDC1, category: "Portrait" },
    { id: 2, src: KSDC8, category: "Landscape" },
    { id: 3, src: "https://images.unsplash.com/photo-1604870570498-5ec12eb77374", category: "Street" },
    { id: 4, src: KSDC6, category: "Commercial" },
    { id: 5, src: "https://images.unsplash.com/photo-1604870570498-5ec12eb77374", category: "Street" },
    { id: 6, src: IMG1, category: "fine-art" },
    { id: 7, src: KSDC3, category: "Portrait" },
    { id: 8, src: KSDC9, category: "Landscape" },
    { id: 9, src: "https://images.unsplash.com/photo-1604870570498-5ec12eb77374", category: "Street" },
    { id: 10, src: KSDC7, category: "Commercial" },
    { id: 11, src: "https://images.unsplash.com/photo-1615191466863-dad6c9ce3bed", category: "Street" },
    { id: 12, src: IMG2, category: "fine-art" },
    { id: 13, src: KSDC2, category: "Portrait" },
    { id: 14, src: KSDC10, category: "Landscape" },
    { id: 15, src: "https://images.unsplash.com/photo-1615191466863-dad6c9ce3bed", category: "Street" },
    { id: 16, src: KSDC8V2, category: "Commercial" },
    { id: 17, src: KSDC5, category: "Portrait" },
    { id: 18, src: KSDC4, category: "Portrait" },
    { id: 19, src: KSDC11, category: "Landscape" },
    { id: 20, src: KSDC12, category: "Landscape" },
    { id: 21, src: KSDC13, category: "Landscape" },
    { id: 22, src: KSDC14, category: "Landscape" },
    { id: 23, src: KSDC15, category: "Landscape" },
    { id: 24, src: KSDC16, category: "Landscape" },
    { id: 25, src: KSDC17, category: "Landscape" },
    { id: 26, src: KSDC18, category: "Landscape" },
    { id: 27, src: KSDC19, category: "Landscape" },
    { id: 28, src: KSDC20, category: "Landscape" },
    { id: 29, src: KSDC21, category: "Landscape" },
    { id: 30, src: KSDC22, category: "Landscape" },
    { id: 31, src: KSDC23, category: "Landscape" },
    { id: 32, src: KSDC24, category: "Landscape" },
    { id: 33, src: KSDC26, category: "Wedding" },
    { id: 34, src: KSDC27, category: "Wedding" },
    { id: 35, src: KSDC28, category: "Wedding" },
    { id: 36, src: KSDC29, category: "Wedding" },
    { id: 37, src: KSDC30, category: "Wedding" },
    { id: 38, src: KSDC31, category: "Wedding" },
    { id: 39, src: KSDC32, category: "Wedding" },
    { id: 40, src: IMG3, category: "fine-art" },
    { id: 41, src: IMG4, category: "fine-art" },
    { id: 42, src: IMG5, category: "fine-art" },
    { id: 43, src: IMG6, category: "fine-art" },
    { id: 44, src: IMG7, category: "fine-art" },
    { id: 45, src: IMG8, category: "fine-art" },
    { id: 46, src: IMG9, category: "fine-art" },
    { id: 47, src: IMG10, category: "fine-art" },
    { id: 48, src: IMG11, category: "fine-art" },
    { id: 49, src: IMG12, category: "fine-art" },
    { id: 50, src: IMG13, category: "fine-art" },
    { id: 51, src: IMG14, category: "fine-art" },
    { id: 52, src: IMG15, category: "fine-art" },
    { id: 53, src: IMG16, category: "fine-art" },
    { id: 54, src: IMG17, category: "fine-art" },
    { id: 55, src: IMG18, category: "fine-art" },
    { id: 56, src: IMG19, category: "fine-art" },
    { id: 57, src: IMG_0083, category: "fine-art" },
    { id: 58, src: IMG_0088, category: "fine-art" },
    { id: 59, src: IMG_0481, category: "fine-art" },
    { id: 60, src: IMG_0483, category: "fine-art" },
    { id: 61, src: IMG_0780, category: "fine-art" },
    { id: 62, src: IMG_0782, category: "fine-art" },
    { id: 63, src: IMG_0783, category: "fine-art" },
    { id: 64, src: IMG_0784, category: "fine-art" },
    { id: 65, src: IMG_0785, category: "fine-art" },
    { id: 66, src: IMG_1404, category: "fine-art" },
    { id: 67, src: IMG_1405, category: "fine-art" },
    { id: 68, src: IMG_1409, category: "fine-art" },
    { id: 69, src: IMG_1411, category: "fine-art" },
    { id: 70, src: IMG_1412, category: "fine-art" },
    { id: 71, src: IMG_1461, category: "fine-art" },
    { id: 72, src: IMG_1465, category: "fine-art" },
    { id: 73, src: IMG_1466, category: "fine-art" },
    { id: 74, src: IMG_1469, category: "fine-art" },
    { id: 75, src: IMG_1470, category: "fine-art" },
    { id: 76, src: IMG_1473, category: "fine-art" },
    { id: 77, src: IMG_1475, category: "fine-art" },
    { id: 78, src: IMG_1477, category: "fine-art" },
    { id: 79, src: IMG_2250, category: "fine-art" },
    { id: 80, src: IMG_2251, category: "fine-art" },
    { id: 81, src: IMG_2252, category: "fine-art" },
  ];

  // {
  //   id: 6,
  //   src: "https://images.unsplash.com/photo-1719072497482-4923772f3d7e",
  //   alt: "Abstract fine art photograph of flowing silk fabric in deep burgundy and gold tones creating dramatic waves and curves against black background",
  //   title: "Flowing Elegance",
  //   description:
  //     "An exploration of movement and form through fabric photography. The interplay of light and shadow on the flowing silk creates an almost sculptural quality, transforming simple material into fine art.",
  //   category: "Fine Art",
  //   location: "London",
  //   date: "Dec 28, 2025",
  //   camera: "Hasselblad X1D II",
  //   settings: "f/5.6, 1/160s, ISO 100",
  //   colorPalette: "vibrant",
  //   popularity: 356,
  // }

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const [shuffledImages, setShuffledImages] = useState([]);

  useEffect(() => {
    setShuffledImages(shuffleArray(portfolioImages));
  }, []);

  const filterImages = () => {
    let filtered = [...shuffledImages];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(
        (img) =>
          img.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (selectedLocation !== 'all') {
      filtered = filtered.filter(
        (img) =>
          img?.location?.toLowerCase()?.replace(' ', '-') === selectedLocation
      );
    }

    if (selectedColor !== 'all') {
      filtered = filtered.filter(
        (img) => img?.colorPalette === selectedColor
      );
    }

    switch (selectedSort) {
      case 'popular':
        filtered.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
        break;

      case 'oldest':
        filtered.sort((a, b) => a.id - b.id);
        break;

      case 'curated':
        filtered.sort(
          (a, b) =>
            (b.popularity || 0) * 0.7 + b.id * 0.3 -
            ((a.popularity || 0) * 0.7 + a.id * 0.3)
        );
        break;

      case 'recent':
      default:
        break;
    }

    return filtered;
  };

  const filteredImages = filterImages();

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSelectedSort('recent');
    setSelectedLocation('all');
    setSelectedColor('all');
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedCategory !== 'all') count++;
    if (selectedLocation !== 'all') count++;
    if (selectedColor !== 'all') count++;
    return count;
  };

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const handleCloseLightbox = () => {
    setSelectedImage(null);
  };

  const handleNextImage = () => {
    const currentIndex = filteredImages?.findIndex((img) => img?.id === selectedImage?.id);
    const nextIndex = (currentIndex + 1) % filteredImages?.length;
    setSelectedImage(filteredImages?.[nextIndex]);
  };

  const handlePrevImage = () => {
    const currentIndex = filteredImages?.findIndex((img) => img?.id === selectedImage?.id);
    const prevIndex = currentIndex === 0 ? filteredImages?.length - 1 : currentIndex - 1;
    setSelectedImage(filteredImages?.[prevIndex]);
  };

  const handleFavoriteToggle = (imageId) => {
    setFavorites((prev) =>
    prev?.includes(imageId) ?
    prev?.filter((id) => id !== imageId) :
    [...prev, imageId]
    );
  };

  const handleShare = () => {
    if (navigator.share && selectedImage) {
      navigator.share({
        title: selectedImage?.title,
        text: selectedImage?.description,
        url: window.location?.href
      })?.catch(() => {
        alert('Sharing is not supported on this device');
      });
    } else {
      alert('Image link copied to clipboard!');
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - viewStartTime) / 1000);
      const minutes = Math.floor(elapsed / 60);
      const seconds = elapsed % 60;
      setViewTime(`${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, [viewStartTime]);

  return (
    <>
      <Helmet>
        <title>Portfolio Gallery - Clixion Photography</title>
        <meta name="description" content="Explore our curated collection of professional photography across Portrait, Landscape, Wedding, Commercial, Street, and Fine Art categories. Filter by style, location, and color palette." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-16">
          <div className="bg-card border-b border-border py-8 md:py-12 lg:py-16">
            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Portfolio Gallery
              </h1>
              <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
                Explore our curated collection of photographic excellence. Each image tells a unique story, captured with artistic vision and technical precision.
              </p>
            </div>
          </div>

          <FilterBar
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedSort={selectedSort}
            onSortChange={setSelectedSort}
            selectedLocation={selectedLocation}
            onLocationChange={setSelectedLocation}
            selectedColor={selectedColor}
            onColorChange={setSelectedColor}
            onClearFilters={handleClearFilters}
            activeFiltersCount={getActiveFiltersCount()} />


          <BreadcrumbNav
            filters={{
              category: selectedCategory,
              location: selectedLocation,
              color: selectedColor
            }} />


          <StatsBar
            totalImages={filteredImages?.length}
            favoritesCount={favorites?.length}
            viewTime={viewTime} />


          {filteredImages?.length > 0 ?
          <GalleryGrid
            images={filteredImages}
            // onImageClick={handleImageClick}
            onFavoriteToggle={handleFavoriteToggle}
            favorites={favorites} /> :


          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-24 text-center">
              <div className="bg-card rounded-lg p-8 md:p-12 lg:p-16 border border-border">
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  No Images Found
                </h2>
                <p className="text-base md:text-lg text-muted-foreground mb-6">
                  Try adjusting your filters to see more results
                </p>
                <button
                onClick={handleClearFilters}
                className="text-accent hover:text-accent/80 font-medium text-sm md:text-base">

                  Clear All Filters
                </button>
              </div>
            </div>
          }
        </main>

        {selectedImage &&
        <Lightbox
          image={selectedImage}
          onClose={handleCloseLightbox}
          onNext={handleNextImage}
          onPrev={handlePrevImage}
          onShare={handleShare}
          onFavoriteToggle={handleFavoriteToggle}
          isFavorite={favorites?.includes(selectedImage?.id)} />

        }
      </div>
    </>);

};

export default PortfolioGallery;