import React, { useState } from 'react';
import Image from '../../../components/AppImage';

const BeforeAfter = ({ beforeImage, beforeImageAlt, afterImage, afterImageAlt }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (e) => {
    if (!isDragging && e?.type !== 'click') return;

    const container = e?.currentTarget?.getBoundingClientRect();
    const x = (e?.type?.includes('touch') ? e?.touches?.[0]?.clientX : e?.clientX) - container?.left;
    const percentage = Math.max(0, Math.min(100, (x / container?.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground text-center">
        Before &amp; After
      </h2>
      <div
        className="relative aspect-[16/9] overflow-hidden rounded-sm cursor-ew-resize select-none"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMove}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
        onTouchMove={handleMove}
        onClick={handleMove}
      >
        <Image
          src={afterImage}
          alt={afterImageAlt}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <Image
            src={beforeImage}
            alt={beforeImageAlt}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
            <div className="flex gap-1">
              <div className="w-1 h-4 bg-foreground" />
              <div className="w-1 h-4 bg-foreground" />
            </div>
          </div>
        </div>
        <div className="absolute top-4 left-4 px-3 py-1.5 md:px-4 md:py-2 bg-black/70 text-white text-xs md:text-sm font-medium rounded-sm">
          Before
        </div>
        <div className="absolute top-4 right-4 px-3 py-1.5 md:px-4 md:py-2 bg-black/70 text-white text-xs md:text-sm font-medium rounded-sm">
          After
        </div>
      </div>
    </div>
  );
};

export default BeforeAfter;