import React, { useState, useEffect, useRef } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const GalleryGrid = ({ images, onImageClick, onFavoriteToggle, favorites }) => {
  const [visibleImages, setVisibleImages] = useState(12);
  const observerRef = useRef(null);
  const loadMoreRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && visibleImages < images.length) {
          setVisibleImages(prev => Math.min(prev + 12, images.length));
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef?.current) {
      observerRef?.current?.observe(loadMoreRef?.current);
    }

    return () => {
      if (observerRef?.current) {
        observerRef?.current?.disconnect();
      }
    };
  }, [visibleImages, images?.length]);

  const displayedImages = images?.slice(0, visibleImages);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
        {displayedImages?.map((image) => (
          <div
            key={image?.id}
            className="group relative bg-card rounded-sm overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
            onClick={() => onImageClick(image)}
          >
            <div className="aspect-[3/4] overflow-hidden">
              <Image
                src={image?.src}
                alt={image?.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white">
                <h3 className="text-base md:text-lg lg:text-xl font-semibold mb-1 line-clamp-1">
                  {image?.title}
                </h3>
                <p className="text-xs md:text-sm opacity-90 line-clamp-2 mb-3">
                  {image?.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs md:text-sm">
                    <span className="flex items-center gap-1">
                      <Icon name="MapPin" size={14} color="white" />
                      {image?.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Icon name="Calendar" size={14} color="white" />
                      {image?.date}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e?.stopPropagation();
                      onFavoriteToggle(image?.id);
                    }}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                    aria-label={favorites?.includes(image?.id) ? "Remove from favorites" : "Add to favorites"}
                  >
                    <Icon
                      name="Heart"
                      size={18}
                      color={favorites?.includes(image?.id) ? "var(--color-accent)" : "white"}
                      strokeWidth={favorites?.includes(image?.id) ? 0 : 2}
                      style={{ fill: favorites?.includes(image?.id) ? "var(--color-accent)" : "none" }}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-2 py-1 rounded-sm text-xs font-medium">
              {image?.category}
            </div>
          </div>
        ))}
      </div>
      {visibleImages < images?.length && (
        <div ref={loadMoreRef} className="flex justify-center mt-8 md:mt-12">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Icon name="Loader2" size={20} className="animate-spin" />
            <span className="text-sm md:text-base">Loading more images...</span>
          </div>
        </div>
      )}
      {visibleImages >= images?.length && images?.length > 0 && (
        <div className="text-center mt-8 md:mt-12 text-muted-foreground">
          <p className="text-sm md:text-base">You've reached the end of the gallery</p>
        </div>
      )}
    </div>
  );
};

export default GalleryGrid;