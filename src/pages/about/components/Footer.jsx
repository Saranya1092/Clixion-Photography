import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date()?.getFullYear();

  const footerLinks = {
    navigation: [
      { label: 'Home', path: '/homepage' },
      { label: 'Portfolio', path: '/portfolio-gallery' },
      { label: 'Services', path: '/services' },
      { label: 'Contact', path: '/contact' }
    ],
    social: [
      { icon: 'Instagram', label: 'Instagram', url: '#' },
      { icon: 'Facebook', label: 'Facebook', url: '#' },
      { icon: 'Twitter', label: 'Twitter', url: '#' },
      { icon: 'Linkedin', label: 'LinkedIn', url: '#' }
    ]
  };

  return (
    <footer className="bg-card border-t border-border py-8 md:py-12 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-12 mb-6 md:mb-8">
          <div>
            <div className="flex items-center gap-3 mb-3 md:mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <Icon name="Camera" size={24} color="var(--color-accent-foreground)" />
              </div>
              <span className="text-xl font-bold text-foreground">Clixion</span>
            </div>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Premium photography services capturing life's most precious moments with artistic excellence and professional reliability.
            </p>
          </div>

          <div>
            <h3 className="text-base md:text-lg text-foreground font-semibold mb-3 md:mb-4">Quick Links</h3>
            <nav className="space-y-2">
              {footerLinks?.navigation?.map((link) => (
                <button
                  key={link?.path}
                  onClick={() => navigate(link?.path)}
                  className="block text-sm md:text-base text-muted-foreground hover:text-accent transition-colors duration-300"
                >
                  {link?.label}
                </button>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-base md:text-lg text-foreground font-semibold mb-3 md:mb-4">Connect With Us</h3>
            <div className="flex gap-3 md:gap-4">
              {footerLinks?.social?.map((social) => (
                <a
                  key={social?.label}
                  href={social?.url}
                  aria-label={social?.label}
                  className="w-10 h-10 bg-muted rounded-sm flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  <Icon name={social?.icon} size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 md:pt-8 border-t border-border text-center">
          <p className="text-xs md:text-sm text-muted-foreground">
            &copy; {currentYear} Clixion Photography. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;