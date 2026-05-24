import React from 'react';
import Icon from '../../../components/AppIcon';

const LocationMap = () => {
  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 md:mb-4">
          Visit Our Studio
        </h2>
        <p className="text-sm md:text-base lg:text-lg text-muted-foreground">
          Located in the heart of New York City, our studio is equipped with state-of-the-art photography equipment and comfortable consultation spaces. Schedule a visit to see our portfolio in person and discuss your project.
        </p>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="aspect-video w-full">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title="Clixion Photography Studio Location"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=40.7589,-73.9851&z=14&output=embed"
            className="border-0"
          />
        </div>
        
        <div className="p-4 md:p-6 space-y-4">
          <div className="flex items-start gap-3">
            <Icon name="MapPin" size={20} color="var(--color-accent)" className="flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">
                Studio Address
              </h3>
              <p className="text-sm md:text-base text-muted-foreground">
                123 Photography Lane<br />
                New York, NY 10001<br />
                United States
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Icon name="Car" size={20} color="var(--color-accent)" className="flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">
                Parking Information
              </h3>
              <p className="text-sm md:text-base text-muted-foreground">
                Street parking available. Public parking garage located 2 blocks away at 125 Main Street.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Icon name="Train" size={20} color="var(--color-accent)" className="flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">
                Public Transportation
              </h3>
              <p className="text-sm md:text-base text-muted-foreground">
                Subway: 1, 2, 3 trains to 34th Street (5 min walk)<br />
                Bus: M34, M16 routes stop nearby
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <a
              href="https://maps.google.com/?q=40.7589,-73.9851"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm md:text-base text-accent hover:text-accent/80 transition-colors duration-300 font-medium"
            >
              <Icon name="ExternalLink" size={16} />
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>

      <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 md:p-6">
        <div className="flex items-start gap-3">
          <Icon name="Calendar" size={20} color="var(--color-warning)" className="flex-shrink-0 mt-1" />
          <div>
            <h4 className="text-sm md:text-base font-semibold text-warning mb-1">
              Studio Visits by Appointment Only
            </h4>
            <p className="text-xs md:text-sm text-muted-foreground">
              To ensure we can give you our full attention, please schedule your studio visit in advance. We offer flexible appointment times including evenings and weekends.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationMap;