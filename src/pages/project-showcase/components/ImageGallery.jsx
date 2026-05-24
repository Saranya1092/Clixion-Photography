import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ImageGallery = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const currentIndex = images?.findIndex(img => img?.src === selectedImage?.src);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % images?.length;
    } else {
      newIndex = (currentIndex - 1 + images?.length) % images?.length;
    }
    
    setSelectedImage(images?.[newIndex]);
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {images?.map((image, index) => (
          <div
            key={index}
            className="group relative aspect-[4/3] overflow-hidden rounded-sm cursor-pointer"
            onClick={() => openLightbox(image)}
          >
            <Image
              src={image?.src}
              alt={image?.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Icon name="ZoomIn" size={32} color="white" />
              </div>
            </div>
            {image?.caption && (
              <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-xs md:text-sm text-white line-clamp-2">{image?.caption}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 md:w-12 md:h-12 rounded-sm bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors duration-300"
            aria-label="Close lightbox"
          >
            <Icon name="X" size={24} color="white" />
          </button>

          <button
            onClick={() => navigateImage('prev')}
            className="absolute left-4 md:left-6 w-10 h-10 md:w-12 md:h-12 rounded-sm bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors duration-300"
            aria-label="Previous image"
          >
            <Icon name="ChevronLeft" size={24} color="white" />
          </button>

          <button
            onClick={() => navigateImage('next')}
            className="absolute right-4 md:right-6 w-10 h-10 md:w-12 md:h-12 rounded-sm bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors duration-300"
            aria-label="Next image"
          >
            <Icon name="ChevronRight" size={24} color="white" />
          </button>

          <div className="max-w-6xl w-full">
            <Image
              src={selectedImage?.src}
              alt={selectedImage?.alt}
              className="w-full h-auto max-h-[80vh] object-contain"
            />
            {selectedImage?.caption && (
              <p className="text-sm md:text-base text-white/90 text-center mt-4 md:mt-6">
                {selectedImage?.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ImageGallery;