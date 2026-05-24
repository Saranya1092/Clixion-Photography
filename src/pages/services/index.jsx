import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ServiceCard from './components/ServiceCard';
import PackageComparison from './components/PackageComparison';
import ProcessTimeline from './components/ProcessTimeline';
import TestimonialCard from './components/TestimonialCard';
import FAQSection from './components/FAQSection';
import BookingModal from './components/BookingModal';

const Services = () => {
  const navigate = useNavigate();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const services = [
  {
    id: 1,
    title: "Wedding Photography",
    subtitle: "Timeless moments, beautifully preserved",
    description: "Capture every precious moment of your special day with our comprehensive wedding photography service. From intimate ceremonies to grand celebrations, we document your love story with artistic vision and technical excellence.",
    image: "https://images.unsplash.com/photo-1669020915651-e452d173b542",
    imageAlt: "Elegant bride and groom embracing during golden hour sunset with romantic soft lighting and natural outdoor setting",
    icon: "Heart",
    price: "2,500",
    priceUnit: "starting",
    priceNote: "Customizable packages available",
    features: [
    "8-10 hours of coverage",
    "Two professional photographers",
    "500+ edited high-resolution images",
    "Online gallery with download rights",
    "Engagement session included"]

  },
  {
    id: 2,
    title: "Portrait Sessions",
    subtitle: "Professional headshots & family portraits",
    description: "Whether you need corporate headshots, family portraits, or personal branding images, our portrait sessions deliver professional results that showcase your best self with confidence and authenticity.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_141b6fda2-1763295319855.png",
    imageAlt: "Professional business woman in navy blazer with confident smile against neutral gray studio background with soft lighting",
    icon: "User",
    price: "350",
    priceUnit: "per session",
    priceNote: "1-2 hour session",
    features: [
    "1-2 hour studio or location session",
    "Multiple outfit changes",
    "30+ edited images",
    "Professional retouching",
    "Print-ready files included"]

  },
  {
    id: 3,
    title: "Commercial Photography",
    subtitle: "Elevate your brand with stunning visuals",
    description: "Professional commercial photography that tells your brand story and drives business results. From product photography to corporate events, we deliver images that convert viewers into customers.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e6bac9e6-1765063611093.png",
    imageAlt: "Modern minimalist product photography setup with luxury watch on white marble surface with dramatic side lighting and shadows",
    icon: "Briefcase",
    price: "500",
    priceUnit: "per hour",
    priceNote: "Project-based pricing available",
    features: [
    "Flexible hourly or project rates",
    "Commercial usage rights",
    "Fast 48-hour turnaround",
    "On-location or studio",
    "Brand consultation included"]

  },
  {
    id: 4,
    title: "Event Coverage",
    subtitle: "Corporate events & celebrations",
    description: "Comprehensive event photography that captures the energy, emotion, and important moments of your corporate gatherings, conferences, or special celebrations with professional discretion.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e2088350-1764651975767.png",
    imageAlt: "Vibrant corporate conference event with diverse attendees networking in modern venue with colorful stage lighting and professional atmosphere",
    icon: "Calendar",
    price: "400",
    priceUnit: "per hour",
    priceNote: "4-hour minimum",
    features: [
    "Full event coverage",
    "Candid and posed shots",
    "Same-day preview gallery",
    "Unlimited edited images",
    "Social media ready files"]

  },
  {
    id: 5,
    title: "Fine Art Prints",
    subtitle: "Museum-quality prints for collectors",
    description: "Transform your space with limited edition fine art photography prints. Each piece is carefully printed on premium materials and comes with a certificate of authenticity for serious collectors.",
    image: "https://images.unsplash.com/photo-1623365755802-d785ab6d428d",
    imageAlt: "Dramatic black and white landscape photograph of misty mountain peaks with layered ridges creating depth in monochrome fine art style",
    icon: "Image",
    price: "250",
    priceUnit: "starting",
    priceNote: "Varies by size and edition",
    features: [
    "Museum-quality archival paper",
    "Limited edition numbering",
    "Certificate of authenticity",
    "Multiple size options",
    "Professional framing available"]

  },
  {
    id: 6,
    title: "Photography Workshops",
    subtitle: "Learn from a professional",
    description: "Elevate your photography skills with hands-on workshops covering composition, lighting, post-processing, and business strategies. Small group sizes ensure personalized attention and practical learning.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_19365ffdf-1766827852207.png",
    imageAlt: "Photography instructor demonstrating camera settings to small group of students outdoors with professional DSLR cameras and natural lighting",
    icon: "GraduationCap",
    price: "450",
    priceUnit: "per workshop",
    priceNote: "Full-day intensive",
    features: [
    "8-hour hands-on training",
    "Small group (max 6 people)",
    "Location shooting practice",
    "Post-processing techniques",
    "Lifetime email support"]

  }];


  const packages = [
  {
    name: "Essential",
    price: "1,500",
    priceUnit: "starting",
    popular: false,
    features: [
    { name: "Coverage Hours", value: "4 hours", included: true },
    { name: "Photographers", value: "1", included: true },
    { name: "Edited Images", value: "200+", included: true },
    { name: "Online Gallery", value: true, included: true },
    { name: "Engagement Session", value: false, included: false },
    { name: "Second Shooter", value: false, included: false },
    { name: "Print Credits", value: false, included: false },
    { name: "Album Design", value: false, included: false }]

  },
  {
    name: "Premium",
    price: "2,500",
    priceUnit: "starting",
    popular: true,
    features: [
    { name: "Coverage Hours", value: "8 hours", included: true },
    { name: "Photographers", value: "2", included: true },
    { name: "Edited Images", value: "500+", included: true },
    { name: "Online Gallery", value: true, included: true },
    { name: "Engagement Session", value: true, included: true },
    { name: "Second Shooter", value: true, included: true },
    { name: "Print Credits", value: "$200", included: true },
    { name: "Album Design", value: false, included: false }]

  },
  {
    name: "Luxury",
    price: "4,500",
    priceUnit: "starting",
    popular: false,
    features: [
    { name: "Coverage Hours", value: "12 hours", included: true },
    { name: "Photographers", value: "2", included: true },
    { name: "Edited Images", value: "800+", included: true },
    { name: "Online Gallery", value: true, included: true },
    { name: "Engagement Session", value: true, included: true },
    { name: "Second Shooter", value: true, included: true },
    { name: "Print Credits", value: "$500", included: true },
    { name: "Album Design", value: true, included: true }]

  }];


  const processSteps = [
  {
    icon: "MessageCircle",
    title: "Initial Consultation",
    duration: "30-60 minutes",
    description: "We start with a complimentary consultation to understand your vision, discuss your needs, and answer any questions you may have about our services.",
    details: [
    "Discuss your photography goals and expectations",
    "Review portfolio and style preferences",
    "Explore package options and customization",
    "Address timeline and availability"]

  },
  {
    icon: "FileText",
    title: "Proposal & Booking",
    duration: "1-2 days",
    description: "Receive a detailed proposal tailored to your needs, including pricing, deliverables, and timeline. Once approved, secure your date with a signed contract and deposit.",
    details: [
    "Customized proposal with transparent pricing",
    "Clear contract outlining all deliverables",
    "Flexible payment options available",
    "Date secured upon deposit receipt"]

  },
  {
    icon: "Calendar",
    title: "Pre-Session Planning",
    duration: "2-4 weeks before",
    description: "Detailed planning session to finalize locations, shot lists, styling, and logistics. We ensure every detail is covered for a smooth and successful shoot.",
    details: [
    "Location scouting and permits if needed",
    "Shot list creation and timeline planning",
    "Styling and wardrobe consultation",
    "Weather contingency planning"]

  },
  {
    icon: "Camera",
    title: "Photography Session",
    duration: "Varies by package",
    description: "The main event! We capture your moments with professional equipment, artistic vision, and attention to detail, ensuring you feel comfortable and confident throughout.",
    details: [
    "Professional lighting and equipment",
    "Direction and posing guidance",
    "Multiple angles and perspectives",
    "Backup equipment for reliability"]

  },
  {
    icon: "Sparkles",
    title: "Post-Production",
    duration: "2-4 weeks",
    description: "Meticulous editing and retouching to bring out the best in every image. Color correction, exposure adjustments, and artistic enhancements ensure stunning final results.",
    details: [
    "Professional color grading",
    "Exposure and composition refinement",
    "Skin retouching and blemish removal",
    "Artistic enhancement and finishing"]

  },
  {
    icon: "Download",
    title: "Delivery & Review",
    duration: "Same day as completion",
    description: "Receive your beautifully edited images through a private online gallery with download rights, print ordering options, and sharing capabilities.",
    details: [
    "Private online gallery access",
    "High-resolution download rights",
    "Print ordering integration",
    "Social media optimized versions"]

  }];


  const testimonials = [
  {
    clientName: "Sarah & Michael Thompson",
    clientImage: "https://images.unsplash.com/photo-1678570459953-ef3c81574719",
    clientImageAlt: "Happy couple smiling together outdoors with bride in white dress and groom in navy suit during golden hour",
    service: "Wedding Photography - Premium Package",
    rating: 5,
    quote: "Absolutely phenomenal experience from start to finish! The photographer captured every emotion and detail of our wedding day perfectly. The images are breathtaking and we couldn\'t be happier with the results. Worth every penny!",
    date: "December 2025",
    beforeAfter: {
      before: "https://img.rocket.new/generatedImages/rocket_gen_img_1880adf5a-1764651975821.png",
      beforeAlt: "Raw unedited wedding ceremony photo showing bride and groom at altar with natural lighting and standard exposure",
      after: "https://img.rocket.new/generatedImages/rocket_gen_img_1d90e16f8-1767073834625.png",
      afterAlt: "Professionally edited wedding photo with enhanced colors, perfect exposure, and romantic atmosphere showing same ceremony moment"
    }
  },
  {
    clientName: "Jennifer Martinez",
    clientImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1e8993e9e-1763297968219.png",
    clientImageAlt: "Professional businesswoman with confident expression wearing gray blazer against neutral background with natural lighting",
    service: "Corporate Headshots",
    rating: 5,
    quote: "The headshots transformed my professional presence! The photographer made me feel comfortable and confident, and the final images exceeded my expectations. I've received countless compliments from colleagues and clients.",
    date: "January 2026",
    beforeAfter: null
  },
  {
    clientName: "David Chen",
    clientImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1c15365ad-1763294170508.png",
    clientImageAlt: "Asian businessman in formal black suit with professional demeanor standing in modern office environment with natural window light",
    service: "Commercial Photography",
    rating: 5,
    quote: "Outstanding commercial work that elevated our brand image significantly. The attention to detail and creative vision resulted in images that perfectly represent our company values. Highly professional and reliable.",
    date: "November 2025",
    beforeAfter: null
  }];


  const faqs = [
  {
    question: "How far in advance should I book?",
    answer: "For weddings and major events, we recommend booking 6-12 months in advance to secure your preferred date. Portrait sessions and commercial projects can typically be scheduled 2-4 weeks out, depending on availability. Peak seasons (May-October for weddings) fill up quickly, so early booking is advisable."
  },
  {
    question: "What is your cancellation and rescheduling policy?",
    answer: "We understand that plans change. Cancellations made 30+ days before your session receive a full refund minus the deposit. Cancellations within 30 days forfeit the deposit but can be applied to a future booking within 12 months. Rescheduling is free if done at least 14 days in advance, subject to availability."
  },
  {
    question: "Do you travel for destination shoots?",
    answer: "Absolutely! We love destination photography and have experience shooting across the country and internationally. Travel fees vary based on location and duration. For destinations over 100 miles, we typically charge travel time at 50% of our hourly rate plus transportation and accommodation costs."
  },
  {
    question: "How long until I receive my photos?",
    answer: "Turnaround times vary by service: Wedding galleries are delivered within 4-6 weeks, portrait sessions within 2-3 weeks, and commercial projects within 1-2 weeks. Rush delivery is available for an additional fee. You'll receive a sneak peek of 10-15 images within 48 hours of your session."
  },
  {
    question: "Can I purchase additional coverage hours?",
    answer: "Yes! Additional hours can be added to any package at our standard hourly rate. We recommend discussing extended coverage during your consultation to ensure seamless scheduling. Last-minute hour additions on the day of your event are subject to availability and may incur a premium rate."
  },
  {
    question: "What happens if you're sick or unable to shoot?",
    answer: "Your peace of mind is our priority. We maintain a network of trusted professional photographers who can step in if an emergency prevents us from shooting. In the unlikely event we cannot provide a suitable replacement, you'll receive a full refund. We also carry professional liability insurance for additional protection."
  },
  {
    question: "Do you provide raw, unedited files?",
    answer: "Our packages include professionally edited images that represent our artistic vision and quality standards. Raw files are not typically provided as they require specialized software and expertise to process. However, raw files can be purchased separately for an additional fee if needed for specific commercial purposes."
  },
  {
    question: "Can we request specific shots or poses?",
    answer: "Absolutely! We encourage you to share inspiration images, shot lists, and specific requests during our planning session. While we'll provide professional guidance on what works best, your vision is important to us. We balance your requests with our creative expertise to deliver exceptional results."
  }];


  const handleBookNow = (service) => {
    setSelectedService(service);
    setIsBookingModalOpen(true);
  };

  const handleSelectPackage = (pkg) => {
    setSelectedService({
      title: `${pkg?.name} Package`,
      price: pkg?.price,
      priceUnit: pkg?.priceUnit
    });
    setIsBookingModalOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Services - Clixion Photography</title>
        <meta name="description" content="Professional photography services including weddings, portraits, commercial, and event coverage. Transparent pricing and exceptional quality." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-16">
          {/* Hero Section */}
          <section className="relative h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1632337161161-f5c9d66394ed"
              alt="Professional photographer adjusting camera settings on tripod in golden hour outdoor setting with dramatic natural lighting"
              className="w-full h-full object-cover" />

            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center px-4 md:px-6 lg:px-8 max-w-4xl">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 md:mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Professional Photography Services
                </h1>
                <p className="text-lg md:text-xl lg:text-2xl text-foreground/80 mb-6 md:mb-8">
                  Exceptional quality, transparent pricing, and unforgettable results
                </p>
                <Button
                  variant="default"
                  size="lg"
                  iconName="Calendar"
                  iconPosition="left"
                  onClick={() => setIsBookingModalOpen(true)}>

                  Book Free Consultation
                </Button>
              </div>
            </div>
          </section>

          {/* Services Grid */}
          <section className="px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20 max-w-7xl mx-auto">
            <div className="text-center mb-8 md:mb-12 lg:mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                Our Services
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                From intimate moments to grand celebrations, we offer comprehensive photography services tailored to your unique needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {services?.map((service) =>
              <ServiceCard
                key={service?.id}
                service={service}
                onBookNow={handleBookNow} />

              )}
            </div>
          </section>

          {/* Package Comparison */}
          <section className="bg-muted px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-8 md:mb-12 lg:mb-16">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Compare Packages
                </h2>
                <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                  Choose the perfect package for your needs with transparent pricing and clear feature comparisons
                </p>
              </div>

              <PackageComparison
                packages={packages}
                onSelectPackage={handleSelectPackage} />

            </div>
          </section>

          {/* Process Timeline */}
          <section className="px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20 max-w-5xl mx-auto">
            <div className="text-center mb-8 md:mb-12 lg:mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                Our Process
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                A seamless journey from consultation to final delivery, ensuring exceptional results every step of the way
              </p>
            </div>

            <ProcessTimeline steps={processSteps} />
          </section>

          {/* Client Testimonials */}
          <section className="bg-muted px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-8 md:mb-12 lg:mb-16">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Client Success Stories
                </h2>
                <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                  Real experiences from clients who trusted us with their most important moments
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {testimonials?.map((testimonial, index) =>
                <TestimonialCard key={index} testimonial={testimonial} />
                )}
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20 max-w-4xl mx-auto">
            <div className="text-center mb-8 md:mb-12 lg:mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                Frequently Asked Questions
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                Everything you need to know about our services, pricing, and process
              </p>
            </div>

            <FAQSection faqs={faqs} />
          </section>

          {/* Trust Signals */}
          <section className="bg-card border-y border-border px-4 md:px-6 lg:px-8 py-8 md:py-12">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                <div className="text-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3 md:mb-4">
                    <Icon name="Shield" size={24} color="var(--color-accent)" className="md:w-8 md:h-8" />
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-foreground mb-1">Fully Insured</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">Professional liability coverage</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3 md:mb-4">
                    <Icon name="Award" size={24} color="var(--color-accent)" className="md:w-8 md:h-8" />
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-foreground mb-1">Award Winning</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">Industry recognized excellence</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3 md:mb-4">
                    <Icon name="Lock" size={24} color="var(--color-accent)" className="md:w-8 md:h-8" />
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-foreground mb-1">Privacy Guaranteed</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">Secure client galleries</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3 md:mb-4">
                    <Icon name="Users" size={24} color="var(--color-accent)" className="md:w-8 md:h-8" />
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-foreground mb-1">500+ Clients</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">Trusted by hundreds</p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Ready to Create Something Beautiful?
              </h2>
              <p className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8 max-w-2xl mx-auto">
                Let's discuss your photography needs and create a customized package that perfectly fits your vision and budget
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Calendar"
                  iconPosition="left"
                  onClick={() => setIsBookingModalOpen(true)}>

                  Book Free Consultation
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Phone"
                  iconPosition="left"
                  onClick={() => navigate('/contact')}>

                  Contact Us
                </Button>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-card border-t border-border px-4 md:px-6 lg:px-8 py-8 md:py-12">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-8">
                <div className="md:col-span-2">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                      <Icon name="Camera" size={24} color="var(--color-accent-foreground)" />
                    </div>
                    <span className="text-xl font-bold text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
                      Clixion
                    </span>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground mb-4">
                    Professional photography services capturing life's most precious moments with artistic vision and technical excellence.
                  </p>
                  <div className="flex items-center gap-4">
                    <a href="#" className="text-muted-foreground hover:text-accent transition-colors duration-200">
                      <Icon name="Instagram" size={20} />
                    </a>
                    <a href="#" className="text-muted-foreground hover:text-accent transition-colors duration-200">
                      <Icon name="Facebook" size={20} />
                    </a>
                    <a href="#" className="text-muted-foreground hover:text-accent transition-colors duration-200">
                      <Icon name="Twitter" size={20} />
                    </a>
                  </div>
                </div>

                <div>
                  <h4 className="text-base md:text-lg font-bold text-foreground mb-4">Quick Links</h4>
                  <ul className="space-y-2">
                    <li>
                      <button onClick={() => navigate('/portfolio-gallery')} className="text-sm md:text-base text-muted-foreground hover:text-accent transition-colors duration-200">
                        Portfolio
                      </button>
                    </li>
                    <li>
                      <button onClick={() => navigate('/about')} className="text-sm md:text-base text-muted-foreground hover:text-accent transition-colors duration-200">
                        About
                      </button>
                    </li>
                    <li>
                      <button onClick={() => navigate('/contact')} className="text-sm md:text-base text-muted-foreground hover:text-accent transition-colors duration-200">
                        Contact
                      </button>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-base md:text-lg font-bold text-foreground mb-4">Contact</h4>
                  <ul className="space-y-2 text-sm md:text-base text-muted-foreground">
                    <li>info@clixion.com</li>
                    <li>+1 (555) 123-4567</li>
                    <li>New York, NY</li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-border pt-6 text-center">
                <p className="text-xs md:text-sm text-muted-foreground">
                  &copy; {new Date()?.getFullYear()} Clixion Photography. All rights reserved.
                </p>
              </div>
            </div>
          </footer>
        </main>

        <BookingModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          selectedService={selectedService} />

      </div>
    </>);

};

export default Services;