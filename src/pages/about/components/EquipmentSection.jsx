import React from 'react';
import Icon from '../../../components/AppIcon';

const EquipmentSection = () => {
  const equipment = {
    cameras: [
      {
        id: 1,
        name: "Canon EOS R5",
        type: "Primary Camera Body",
        specs: "45MP Full-Frame Sensor, 8K Video, In-Body Stabilization",
        icon: "Camera"
      },
      {
        id: 2,
        name: "Canon EOS R6 Mark II",
        type: "Secondary Camera Body",
        specs: "24MP Full-Frame Sensor, Dual Pixel AF, 40fps Burst",
        icon: "Camera"
      },
      {
        id: 3,
        name: "Sony A7R V",
        type: "Backup Camera Body",
        specs: "61MP Full-Frame Sensor, AI-Based AF, 8-Stop Stabilization",
        icon: "Camera"
      }
    ],
    lenses: [
      {
        id: 1,
        name: "Canon RF 24-70mm f/2.8L",
        type: "Standard Zoom",
        usage: "Versatile workhorse for portraits and events"
      },
      {
        id: 2,
        name: "Canon RF 70-200mm f/2.8L",
        type: "Telephoto Zoom",
        usage: "Ceremony coverage and candid moments"
      },
      {
        id: 3,
        name: "Canon RF 50mm f/1.2L",
        type: "Prime Lens",
        usage: "Low-light portraits and artistic bokeh"
      },
      {
        id: 4,
        name: "Canon RF 85mm f/1.2L",
        type: "Portrait Prime",
        usage: "Professional headshots and detail shots"
      },
      {
        id: 5,
        name: "Canon RF 15-35mm f/2.8L",
        type: "Wide-Angle Zoom",
        usage: "Landscape and architectural photography"
      }
    ],
    lighting: [
      {
        id: 1,
        name: "Profoto B10 Plus",
        description: "500Ws portable flash with TTL and HSS capabilities"
      },
      {
        id: 2,
        name: "Godox AD600 Pro",
        description: "600Ws outdoor strobe with wireless control"
      },
      {
        id: 3,
        name: "Aputure 600d Pro",
        description: "Continuous LED lighting for video and hybrid shoots"
      }
    ],
    accessories: [
      "Peak Design Carbon Fiber Tripod",
      "DJI Ronin RS3 Pro Gimbal",
      "Manfrotto Monopod with Fluid Head",
      "Calibrite ColorChecker Passport",
      "SanDisk Extreme Pro CFexpress Cards",
      "Think Tank Photo Airport Roller Derby",
      "Datacolor SpyderX Elite Monitor Calibrator"
    ]
  };

  return (
    <section className="py-12 md:py-16 lg:py-24 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-foreground mb-3 md:mb-4">
            Professional Equipment
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Industry-leading gear that ensures exceptional image quality and reliability
          </p>
        </div>

        <div className="space-y-8 md:space-y-12 lg:space-y-16">
          <div>
            <h3 className="text-xl md:text-2xl lg:text-3xl text-foreground mb-4 md:mb-6 lg:mb-8 flex items-center gap-3">
              <Icon name="Camera" size={24} color="var(--color-accent)" className="md:w-8 md:h-8" />
              Camera Bodies
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {equipment?.cameras?.map((camera) => (
                <div key={camera?.id} className="bg-card p-4 md:p-6 rounded-sm border border-border">
                  <div className="flex items-start gap-3 mb-3 md:mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-sm flex items-center justify-center flex-shrink-0">
                      <Icon name={camera?.icon} size={20} color="var(--color-accent)" className="md:w-6 md:h-6" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-base md:text-lg lg:text-xl text-foreground font-semibold mb-1">
                        {camera?.name}
                      </h4>
                      <p className="text-xs md:text-sm text-accent">{camera?.type}</p>
                    </div>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground">{camera?.specs}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl md:text-2xl lg:text-3xl text-foreground mb-4 md:mb-6 lg:mb-8 flex items-center gap-3">
              <Icon name="Focus" size={24} color="var(--color-accent)" className="md:w-8 md:h-8" />
              Lens Collection
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {equipment?.lenses?.map((lens) => (
                <div key={lens?.id} className="bg-card p-4 md:p-6 rounded-sm border border-border">
                  <h4 className="text-base md:text-lg lg:text-xl text-foreground font-semibold mb-2">
                    {lens?.name}
                  </h4>
                  <p className="text-xs md:text-sm text-accent mb-2">{lens?.type}</p>
                  <p className="text-sm md:text-base text-muted-foreground">{lens?.usage}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl md:text-2xl lg:text-3xl text-foreground mb-4 md:mb-6 lg:mb-8 flex items-center gap-3">
              <Icon name="Lightbulb" size={24} color="var(--color-accent)" className="md:w-8 md:h-8" />
              Lighting Equipment
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {equipment?.lighting?.map((light) => (
                <div key={light?.id} className="bg-card p-4 md:p-6 rounded-sm border border-border">
                  <h4 className="text-base md:text-lg lg:text-xl text-foreground font-semibold mb-2 md:mb-3">
                    {light?.name}
                  </h4>
                  <p className="text-sm md:text-base text-muted-foreground">{light?.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl md:text-2xl lg:text-3xl text-foreground mb-4 md:mb-6 lg:mb-8 flex items-center gap-3">
              <Icon name="Package" size={24} color="var(--color-accent)" className="md:w-8 md:h-8" />
              Essential Accessories
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              {equipment?.accessories?.map((accessory, index) => (
                <div key={index} className="flex items-center gap-3 bg-card p-3 md:p-4 rounded-sm border border-border">
                  <Icon name="Check" size={16} color="var(--color-accent)" className="flex-shrink-0" />
                  <span className="text-sm md:text-base text-foreground">{accessory}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EquipmentSection;