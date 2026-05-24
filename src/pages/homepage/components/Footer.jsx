import React from 'react';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const footerLinks = {
    company: [
      { label: 'About Us', path: '/about' },
      { label: 'Portfolio', path: '/portfolio-gallery' },
      { label: 'Services', path: '/services' },
      { label: 'Contact', path: '/contact' }
    ],
    services: [
      { label: 'Wedding Photography', path: '/services' },
      { label: 'Portrait Sessions', path: '/services' },
      { label: 'Commercial Work', path: '/services' },
      { label: 'Fine Art Prints', path: '/services' }
    ],
    resources: [
      { label: 'Blog & Insights', path: '#' },
      { label: 'Photography Tips', path: '#' },
      { label: 'Client Portal', path: '#' },
      { label: 'FAQ', path: '#' }
    ]
  };

  const socialLinks = [
    { icon: 'Instagram', label: 'Instagram', url: '#' },
    { icon: 'Facebook', label: 'Facebook', url: '#' },
    { icon: 'Twitter', label: 'Twitter', url: '#' },
    { icon: 'Linkedin', label: 'LinkedIn', url: '#' }
  ];

  return (
    <footer className="bg-foreground text-background py-12 md:py-16 lg:py-20 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-12 md:mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent flex items-center justify-center">
                <Icon name="Camera" size={24} color="var(--color-accent-foreground)" />
              </div>
              <span className="text-xl md:text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                Clixion
              </span>
            </div>
            <p className="text-sm md:text-base text-background/80 mb-6 leading-relaxed max-w-md">
              Where artistry meets reliability. Creating timeless photography that preserves your most precious moments with exceptional quality and artistic vision.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks?.map((social) => (
                <a
                  key={social?.label}
                  href={social?.url}
                  className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-accent transition-all duration-300"
                  aria-label={social?.label}
                >
                  <Icon name={social?.icon} size={18} color="var(--color-background)" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base md:text-lg font-semibold mb-4 md:mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks?.company?.map((link) => (
                <li key={link?.label}>
                  <a
                    href={link?.path}
                    className="text-sm md:text-base text-background/80 hover:text-accent transition-colors duration-300"
                  >
                    {link?.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base md:text-lg font-semibold mb-4 md:mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Services
            </h3>
            <ul className="space-y-3">
              {footerLinks?.services?.map((link) => (
                <li key={link?.label}>
                  <a
                    href={link?.path}
                    className="text-sm md:text-base text-background/80 hover:text-accent transition-colors duration-300"
                  >
                    {link?.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base md:text-lg font-semibold mb-4 md:mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Resources
            </h3>
            <ul className="space-y-3">
              {footerLinks?.resources?.map((link) => (
                <li key={link?.label}>
                  <a
                    href={link?.path}
                    className="text-sm md:text-base text-background/80 hover:text-accent transition-colors duration-300"
                  >
                    {link?.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs md:text-sm text-background/70 text-center md:text-left">
              &copy; {currentYear} Clixion Photography. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-xs md:text-sm text-background/70 hover:text-accent transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-xs md:text-sm text-background/70 hover:text-accent transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-xs md:text-sm text-background/70 hover:text-accent transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;