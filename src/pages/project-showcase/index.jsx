import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ProjectHero from './components/ProjectHero';
import ProjectMetadata from './components/ProjectMetadata';
import ProjectStory from './components/ProjectStory';
import ImageGallery from './components/ImageGallery';
import TechnicalBreakdown from './components/TechnicalBreakdown';
import ClientTestimonial from './components/ClientTestimonial';
import BeforeAfter from './components/BeforeAfter';
import RelatedProjects from './components/RelatedProjects';
import ShareProject from './components/ShareProject';
import PrintPurchase from './components/PrintPurchase';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const ProjectShowcase = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projectData = {
    heroImage: "https://images.unsplash.com/photo-1600243224541-0d53bb1f872b",
    heroImageAlt: "Elegant bride in flowing white wedding dress standing in sunlit garden with blooming flowers and vintage architecture in background",
    category: "Wedding Photography",
    location: "Napa Valley, California",
    date: "September 15, 2025",
    title: "Sarah & Michael\'s Vineyard Wedding",
    subtitle: "A romantic celebration of love amidst rolling vineyards and golden hour magic"
  };

  const metadata = {
    camera: "Canon EOS R5",
    lens: "RF 50mm f/1.2L USM",
    settings: "f/1.8, 1/500s, ISO 400",
    duration: "12 Hours",
    teamSize: "3 Photographers",
    location: "Napa Valley Estate"
  };

  const story = {
    title: "The Story Behind the Lens",
    paragraphs: [
    "When Sarah and Michael first reached out about their vineyard wedding, they shared a vision that went beyond traditional wedding photography. They wanted their day captured with the same artistry and emotion that defined their relationship—authentic, timeless, and deeply personal.",
    "The morning began with golden light streaming through the bridal suite windows as Sarah prepared with her closest friends. Every detail, from the hand-embroidered veil passed down through three generations to the custom floral arrangements featuring locally-sourced blooms, told a story of thoughtful preparation and family heritage.",
    "The ceremony took place in a secluded garden overlooking the vineyard, with the late afternoon sun creating a natural spotlight on the couple. The challenge was capturing both the intimate moments between Sarah and Michael and the sweeping landscape that made this location so special. Using a combination of prime lenses and strategic positioning, we documented every tear, every smile, and every stolen glance.",
    "As golden hour approached, we ventured into the vineyard rows for couple portraits. The interplay of light filtering through grape leaves created a magical, almost ethereal quality. This is where the technical expertise truly mattered—balancing natural light with subtle fill flash to maintain the romantic atmosphere while ensuring perfect exposure."],

    highlights: [
    "Captured over 2,500 images throughout the 12-hour coverage",
    "Utilized three different camera bodies to ensure no moment was missed",
    "Incorporated drone photography for stunning aerial vineyard perspectives",
    "Delivered 450 fully edited images within two weeks",
    "Created a custom wedding album featuring 80 signature moments"]

  };

  const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1692554502481-9e7228083e6c",
    alt: "Bride and groom holding hands walking through vineyard rows at sunset with warm golden light filtering through grape vines",
    caption: "Golden hour magic in the vineyard"
  },
  {
    src: "https://images.unsplash.com/photo-1512604076142-d6ed7d145d88",
    alt: "Close-up of bride\'s hands holding white rose bouquet with delicate lace wedding dress details visible",
    caption: "Intricate details of the bridal bouquet"
  },
  {
    src: "https://images.unsplash.com/photo-1708126755508-989ade66dc18",
    alt: "Groom adjusting bow tie in mirror with groomsmen in background preparing for ceremony in elegant room",
    caption: "Groom\'s preparation moments"
  },
  {
    src: "https://images.unsplash.com/photo-1734277092266-72105b0ecbb4",
    alt: "Bride walking down outdoor aisle lined with white chairs and floral arrangements with vineyard hills in background",
    caption: "The ceremony processional"
  },
  {
    src: "https://images.unsplash.com/photo-1721679241834-2a5e6e26ced1",
    alt: "Newlyweds sharing first kiss as married couple with guests cheering and throwing flower petals in celebration",
    caption: "The first kiss as husband and wife"
  },
  {
    src: "https://images.unsplash.com/photo-1723652871570-5a69ce779d7e",
    alt: "Bride and groom dancing together at reception with string lights overhead and guests watching in background",
    caption: "First dance under the stars"
  }];


  const technicalBreakdowns = [
  {
    image: "https://images.unsplash.com/photo-1611273159848-8e3cf627bf22",
    imageAlt: "Bride in flowing white dress twirling in vineyard with dramatic backlighting creating silhouette effect and lens flare",
    title: "Mastering Backlight & Silhouettes",
    description: "This shot required precise positioning to use the sun as a natural backlight while maintaining detail in the bride's dress. The key was exposing for the highlights while using a reflector to bounce light back onto the subject, creating that ethereal glow without losing the dress texture.",
    techniques: [
    "Spot metering on the dress fabric",
    "f/1.8 aperture for shallow depth of field",
    "Gold reflector for warm fill light",
    "Slight underexposure for dramatic effect"]

  },
  {
    image: "https://images.unsplash.com/photo-1625038032515-308ab14d10b9",
    imageAlt: "Wide-angle shot of outdoor wedding ceremony with symmetrical aisle, floral decorations, and vineyard landscape in background",
    title: "Capturing the Grand Scene",
    description: "Wide-angle ceremony shots present unique challenges—maintaining sharpness across the entire frame while managing varying light conditions. This image used a combination of natural light and strategically placed off-camera flash to ensure even exposure from foreground to background.",
    techniques: [
    "16mm focal length for expansive view",
    "f/8 aperture for maximum depth of field",
    "Off-camera flash for fill lighting",
    "Graduated ND filter for sky exposure"]

  }];


  const testimonial = {
    quote: "Working with this team was the best decision we made for our wedding. They didn't just take photos—they captured the essence of our love story. Every image brings us back to that perfect day, and we're forever grateful for their artistry and professionalism.",
    clientName: "Sarah & Michael Thompson",
    clientRole: "Newlyweds, September 2025",
    clientImage: "https://images.unsplash.com/photo-1707193393717-e9c82e76469b",
    clientImageAlt: "Happy bride and groom smiling together in close-up portrait with soft natural lighting and vineyard background",
    rating: 5
  };

  const relatedProjects = [
  {
    image: "https://images.unsplash.com/photo-1536647764756-55c6f5bb7819",
    imageAlt: "Elegant couple in formal attire posing in modern urban setting with architectural elements and city lights",
    category: "Engagement",
    title: "Downtown Romance Session",
    description: "Urban engagement photography capturing modern love in the heart of the city"
  },
  {
    image: "https://images.unsplash.com/photo-1720811178221-1bad608735aa",
    imageAlt: "Bride and groom standing on beach at sunset with waves and dramatic sky in background",
    category: "Wedding",
    title: "Coastal Celebration",
    description: "Beachside wedding with stunning ocean views and sunset ceremony"
  },
  {
    image: "https://images.unsplash.com/photo-1685524989124-a14d282ae625",
    imageAlt: "Couple dancing in rustic barn venue with string lights and wooden beams creating romantic atmosphere",
    category: "Wedding",
    title: "Rustic Barn Wedding",
    description: "Charming countryside wedding in a beautifully restored historic barn"
  }];


  const featuredPrintImages = [
  {
    src: "https://images.unsplash.com/photo-1678570459953-ef3c81574719",
    alt: "Bride in flowing white dress twirling in vineyard with dramatic backlighting and golden hour glow",
    title: "Vineyard Elegance",
    description: "Limited edition fine art print capturing the magic of golden hour"
  },
  {
    src: "https://images.unsplash.com/photo-1721401819773-ec5b66cc4ca4",
    alt: "Bride and groom walking hand in hand through vineyard rows with sunset light filtering through vines",
    title: "Golden Hour Walk",
    description: "Romantic moment preserved in museum-quality print"
  },
  {
    src: "https://images.unsplash.com/photo-1537888681972-cde1bc02b55c",
    alt: "Newlyweds sharing first kiss with guests celebrating and throwing flower petals in joyful moment",
    title: "First Kiss Celebration",
    description: "Capturing the joy and emotion of the ceremony\'s pinnacle moment"
  },
  {
    src: "https://images.unsplash.com/photo-1707192324808-badf097b0f32",
    alt: "Couple dancing together under string lights at reception with romantic ambiance and soft lighting",
    title: "First Dance Magic",
    description: "Intimate reception moment under the stars"
  }];


  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <ProjectHero project={projectData} />

        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12 lg:py-16 space-y-12 md:space-y-16 lg:space-y-20">
          <ProjectMetadata metadata={metadata} />

          <ProjectStory story={story} />

          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-6 md:mb-8 text-center">
              Project Gallery
            </h2>
            <ImageGallery images={galleryImages} />
          </div>

          <TechnicalBreakdown breakdowns={technicalBreakdowns} />

          <BeforeAfter
            beforeImage="https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg"
            beforeImageAlt="Raw unedited wedding photo showing flat lighting and muted colors in vineyard setting"
            afterImage="https://images.pexels.com/photos/1024967/pexels-photo-1024967.jpeg"
            afterImageAlt="Professionally edited wedding photo with enhanced colors, dramatic lighting, and refined composition" />


          <ClientTestimonial testimonial={testimonial} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="lg:col-span-2">
              <PrintPurchase featuredImages={featuredPrintImages} />
            </div>
            <div className="space-y-6">
              <ShareProject projectTitle={projectData?.title} />
              <div className="bg-card rounded-sm p-6 md:p-8">
                <div className="text-center space-y-4">
                  <Icon name="Calendar" size={48} color="var(--color-accent)" className="mx-auto" />
                  <h3 className="text-lg md:text-xl font-semibold text-foreground">
                    Book Your Session
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground">
                    Ready to create your own story? Let's discuss your vision and make it a reality.
                  </p>
                  <Button
                    variant="default"
                    size="lg"
                    iconName="ArrowRight"
                    iconPosition="right"
                    fullWidth
                    onClick={() => navigate('/contact')}>

                    Schedule Consultation
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <RelatedProjects projects={relatedProjects} />
        </div>

        <footer className="bg-card border-t border-border mt-12 md:mt-16 lg:mt-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-sm bg-accent flex items-center justify-center">
                    <Icon name="Camera" size={24} color="var(--color-accent-foreground)" />
                  </div>
                  <span className="text-xl font-bold text-foreground">Clixion</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Capturing moments that matter with artistic vision and technical precision.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-foreground mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  {[
                  { label: 'Home', path: '/homepage' },
                  { label: 'Portfolio', path: '/portfolio-gallery' },
                  { label: 'About', path: '/about' },
                  { label: 'Services', path: '/services' }]?.
                  map((link, index) =>
                  <li key={index}>
                      <button
                      onClick={() => navigate(link?.path)}
                      className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300">

                        {link?.label}
                      </button>
                    </li>
                  )}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-foreground mb-4">Contact</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>info@clixion.com</li>
                  <li>+1 (555) 123-4567</li>
                  <li>Napa Valley, CA</li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-foreground mb-4">Follow Us</h4>
                <div className="flex gap-3">
                  {['Instagram', 'Facebook', 'Twitter', 'Linkedin']?.map((social, index) =>
                  <button
                    key={index}
                    className="w-10 h-10 rounded-sm bg-muted hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-all duration-300"
                    aria-label={`Follow on ${social}`}>

                      <Icon name={social} size={18} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-muted-foreground text-center md:text-left">
                © {new Date()?.getFullYear()} Clixion Photography. All rights reserved.
              </p>
              <div className="flex gap-6">
                <button className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300">
                  Privacy Policy
                </button>
                <button className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300">
                  Terms of Service
                </button>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>);

};

export default ProjectShowcase;