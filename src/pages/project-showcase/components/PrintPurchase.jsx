import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';


const PrintPurchase = ({ featuredImages }) => {
  const [selectedImage, setSelectedImage] = useState(featuredImages?.[0]);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('');

  const sizeOptions = [
    { value: '8x10', label: '8" × 10" - $49', description: 'Perfect for desk or shelf display' },
    { value: '11x14', label: '11" × 14" - $79', description: 'Ideal for small wall spaces' },
    { value: '16x20', label: '16" × 20" - $129', description: 'Statement piece for any room' },
    { value: '24x36', label: '24" × 36" - $249', description: 'Gallery-quality large format' }
  ];

  const materialOptions = [
    { value: 'canvas', label: 'Canvas Print', description: 'Museum-quality canvas with protective coating' },
    { value: 'metal', label: 'Metal Print', description: 'Vibrant colors on aluminum with glossy finish' },
    { value: 'acrylic', label: 'Acrylic Print', description: 'Modern look with depth and luminosity' },
    { value: 'framed', label: 'Framed Print', description: 'Premium paper in custom wooden frame' }
  ];

  return (
    <div className="bg-card rounded-sm p-6 md:p-8 lg:p-10">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 md:mb-8 text-center">
        Purchase Prints
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        <div className="space-y-4">
          <div className="aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src={selectedImage?.src}
              alt={selectedImage?.alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-2 md:gap-3">
            {featuredImages?.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(image)}
                className={`aspect-square overflow-hidden rounded-sm border-2 transition-all duration-300 ${
                  selectedImage?.src === image?.src
                    ? 'border-accent' :'border-transparent hover:border-muted'
                }`}
              >
                <Image
                  src={image?.src}
                  alt={image?.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 md:space-y-6">
          <div>
            <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2">
              {selectedImage?.title}
            </h3>
            <p className="text-sm md:text-base text-muted-foreground">
              {selectedImage?.description}
            </p>
          </div>

          <Select
            label="Select Size"
            placeholder="Choose print size"
            options={sizeOptions}
            value={selectedSize}
            onChange={setSelectedSize}
            required
          />

          <Select
            label="Select Material"
            placeholder="Choose print material"
            options={materialOptions}
            value={selectedMaterial}
            onChange={setSelectedMaterial}
            required
          />

          <div className="bg-muted/50 rounded-sm p-4 md:p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm md:text-base text-muted-foreground">Print</span>
              <span className="text-sm md:text-base font-medium text-foreground">
                {selectedSize ? sizeOptions?.find(s => s?.value === selectedSize)?.label?.split(' - ')?.[1] : '$0'}
              </span>
            </div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm md:text-base text-muted-foreground">Material</span>
              <span className="text-sm md:text-base font-medium text-foreground">Included</span>
            </div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm md:text-base text-muted-foreground">Shipping</span>
              <span className="text-sm md:text-base font-medium text-foreground">$15</span>
            </div>
            <div className="border-t border-border pt-3 mt-3">
              <div className="flex items-center justify-between">
                <span className="text-base md:text-lg font-semibold text-foreground">Total</span>
                <span className="text-lg md:text-xl font-bold text-accent">
                  {selectedSize ? `$${parseInt(sizeOptions?.find(s => s?.value === selectedSize)?.label?.split('$')?.[1]) + 15}` : '$15'}
                </span>
              </div>
            </div>
          </div>

          <Button
            variant="default"
            size="lg"
            iconName="ShoppingCart"
            iconPosition="left"
            fullWidth
            disabled={!selectedSize || !selectedMaterial}
          >
            Add to Cart
          </Button>

          <div className="flex items-start gap-3 p-4 bg-muted/30 rounded-sm">
            <Icon name="Info" size={20} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
            <p className="text-xs md:text-sm text-muted-foreground">
              All prints are produced using archival-quality materials and come with a certificate of authenticity. Estimated delivery: 7-10 business days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrintPurchase;