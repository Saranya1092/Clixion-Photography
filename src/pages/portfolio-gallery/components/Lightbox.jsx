import React, { useEffect } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const Lightbox = ({ image, onClose, onNext, onPrev, onShare, onFavoriteToggle, isFavorite }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.key === 'Escape') onClose();
      if (e?.key === 'ArrowRight') onNext();
      if (e?.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, onNext, onPrev]);

  if (!image) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
        aria-label="Close lightbox"
      >
        <Icon name="X" size={24} color="white" />
      </button>
      <button
        onClick={onPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors hidden md:block"
        aria-label="Previous image"
      >
        <Icon name="ChevronLeft" size={28} color="white" />
      </button>
      <button
        onClick={onNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors hidden md:block"
        aria-label="Next image"
      >
        <Icon name="ChevronRight" size={28} color="white" />
      </button>
      <div className="w-full h-full flex flex-col lg:flex-row items-center justify-center p-4 md:p-8 gap-4 lg:gap-8">
        <div className="flex-1 flex items-center justify-center max-h-[60vh] lg:max-h-full">
          <Image
            src={image?.src}
            alt={image?.alt}
            className="max-w-full max-h-full object-contain rounded-sm"
          />
        </div>

        <div className="w-full lg:w-96 bg-card/95 backdrop-blur-sm rounded-lg p-4 md:p-6 lg:p-8 max-h-[35vh] lg:max-h-full overflow-y-auto">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-2">
                {image?.title}
              </h2>
              <div className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded-sm text-xs md:text-sm font-medium">
                {image?.category}
              </div>
            </div>
            <button
              onClick={() => onFavoriteToggle(image?.id)}
              className="p-2 rounded-full hover:bg-muted transition-colors"
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              <Icon
                name="Heart"
                size={24}
                color={isFavorite ? "var(--color-accent)" : "var(--color-foreground)"}
                strokeWidth={isFavorite ? 0 : 2}
                style={{ fill: isFavorite ? "var(--color-accent)" : "none" }}
              />
            </button>
          </div>

          <p className="text-sm md:text-base text-muted-foreground mb-6 leading-relaxed">
            {image?.description}
          </p>

          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3 text-sm md:text-base text-foreground">
              <Icon name="MapPin" size={18} color="var(--color-accent)" />
              <span>{image?.location}</span>
            </div>
            <div className="flex items-center gap-3 text-sm md:text-base text-foreground">
              <Icon name="Calendar" size={18} color="var(--color-accent)" />
              <span>{image?.date}</span>
            </div>
            <div className="flex items-center gap-3 text-sm md:text-base text-foreground">
              <Icon name="Camera" size={18} color="var(--color-accent)" />
              <span>{image?.camera}</span>
            </div>
            <div className="flex items-center gap-3 text-sm md:text-base text-foreground">
              <Icon name="Aperture" size={18} color="var(--color-accent)" />
              <span>{image?.settings}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              iconName="Share2"
              iconPosition="left"
              onClick={onShare}
              fullWidth
            >
              Share
            </Button>
            <Button
              variant="default"
              size="sm"
              iconName="Download"
              iconPosition="left"
              fullWidth
            >
              Download
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 md:hidden">
        <button
          onClick={onPrev}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          aria-label="Previous image"
        >
          <Icon name="ChevronLeft" size={24} color="white" />
        </button>
        <button
          onClick={onNext}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          aria-label="Next image"
        >
          <Icon name="ChevronRight" size={24} color="white" />
        </button>
      </div>
    </div>
  );
};

export default Lightbox;