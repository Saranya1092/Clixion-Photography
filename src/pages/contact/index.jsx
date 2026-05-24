import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ContactInfo from './components/ContactInfo';
import ContactForm from './components/ContactForm';
import LocationMap from './components/LocationMap';
import FAQSection from './components/FAQSection';
import Icon from '../../components/AppIcon';

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Contact Us - Book Your Photography Session | Clixion</title>
        <meta
          name="description"
          content="Get in touch with Clixion Photography. Book a consultation, inquire about services, or schedule your photography session. We respond within 24 hours."
        />
        <meta name="keywords" content="contact photographer, book photography session, photography consultation, wedding photographer contact, portrait photography booking" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-20 md:pt-24 lg:pt-28">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-accent/5 via-background to-accent/10 py-12 md:py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-xs md:text-sm font-medium mb-4 md:mb-6">
                  <Icon name="MessageSquare" size={16} />
                  Let's Create Together
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-4 md:mb-6">
                  Get in Touch
                </h1>
                <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed">
                  Ready to capture your special moments? We'd love to hear about your vision and discuss how we can bring it to life through exceptional photography.
                </p>
              </div>
            </div>
          </section>

          {/* Main Contact Section */}
          <section className="py-12 md:py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
                {/* Contact Information */}
                <div>
                  <ContactInfo />
                </div>

                {/* Contact Form */}
                <div>
                  <div className="bg-card border border-border rounded-lg p-6 md:p-8 lg:p-10">
                    <ContactForm />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Location Map Section */}
          <section className="py-12 md:py-16 lg:py-20 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
              <LocationMap />
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-12 md:py-16 lg:py-20">
            <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
              <FAQSection />
            </div>
          </section>

          {/* Emergency Contact Banner */}
          <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-r from-accent/10 via-accent/5 to-accent/10">
            <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
              <div className="bg-card border border-border rounded-lg p-6 md:p-8 lg:p-10">
                <Icon name="Zap" size={40} color="var(--color-accent)" className="mx-auto mb-4 md:mb-6" />
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 md:mb-4">
                  Need Immediate Assistance?
                </h2>
                <p className="text-sm md:text-base lg:text-lg text-muted-foreground mb-6 md:mb-8">
                  For urgent inquiries or last-minute bookings, call us directly. We're here to help make your photography dreams a reality.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href="tel:+918667542701"
                    className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-6 md:px-8 py-3 md:py-4 rounded-lg font-semibold text-sm md:text-base hover:bg-accent/90 transition-all duration-300 hover:scale-105"
                  >
                    <Icon name="Phone" size={20} />
                    8667542701
                  </a>
                  <a
                    href="mailto:clixionphotography@gmail.com "
                    className="inline-flex items-center gap-3 bg-secondary text-secondary-foreground border border-border px-6 md:px-8 py-3 md:py-4 rounded-lg font-semibold text-sm md:text-base hover:bg-muted transition-all duration-300"
                  >
                    <Icon name="Mail" size={20} />
                    clixionphotography@gmail.com 
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-card border-t border-border py-8 md:py-12">
            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                    <Icon name="Camera" size={24} color="var(--color-accent-foreground)" />
                  </div>
                  <span className="text-xl font-bold text-foreground">Clixion</span>
                </div>
                <p className="text-sm text-muted-foreground text-center md:text-left">
                  &copy; {new Date()?.getFullYear()} Clixion Photography. All rights reserved.
                </p>
                <div className="flex items-center gap-4">
                  <a href="/privacy" className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300">
                    Privacy Policy
                  </a>
                  <a href="/terms" className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300">
                    Terms of Service
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </>
  );
};

export default Contact;