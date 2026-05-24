import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Logo from "../../../public/assets/images/Logo/Logo(4).png";
import BrochurePDF from '../../assets/Brochure.pdf';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { path: '/homepage', label: 'Home' },
    { path: '/portfolio-gallery', label: 'Portfolio' },
    { label: 'Brochure', external: true, url: BrochurePDF },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/contact', label: 'Contact' }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <>
      <header className="header-container" style={styles.headerContainer}>
        <div className="header-content">
          <div className="header-logo cursor-pointer" style={styles.logoWrapper} onClick={() => handleNavigation('/homepage')}>
            <img src={Logo} alt="Clixion Logo" style={styles.logoImage} />
          </div>

          <nav className="header-nav">
            {navigationItems.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="header-nav-link"
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.path}
                  onClick={() => handleNavigation(item.path)}
                  className={`header-nav-link ${isActivePath(item.path) ? 'active' : ''}`}
                >
                  {item.label}
                </button>
              )
            )}
          </nav>

          <div className="header-actions">
            <Button
              variant="outline"
              size="sm"
              iconName="Calendar"
              iconPosition="left"
              onClick={() => handleNavigation('/contact')}
              className="hidden lg:flex"
            >
              Book Consultation
            </Button>

            <button
              className="header-mobile-toggle"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open mobile menu"
            >
              <Icon name="Menu" size={24} color="var(--color-foreground)" />
            </button>
          </div>
        </div>
      </header>
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu-header">
            <div className="header-logo">
              <img src={Logo} alt="Clixion Logo" className="h-7 w-auto object-contain"/>
            </div>
            <button
              className="mobile-menu-close"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close mobile menu"
            >
              <Icon name="X" size={24} color="var(--color-foreground)" />
            </button>
          </div>

          <nav className="mobile-menu-nav">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`mobile-menu-link ${isActivePath(item?.path) ? 'active' : ''}`}
              >
                {item?.label}
              </button>
            ))}
            <Button
              variant="default"
              size="default"
              iconName="Calendar"
              iconPosition="left"
              onClick={() => handleNavigation('/contact')}
              fullWidth
              className="mt-4"
            >
              Book Consultation
            </Button>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;

const styles = {
  headerContainer: {
    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.25)',
  },
  logoWrapper: {
    // backgroundColor: '#2d2d2d',
    backgroundColor: 'transparent',
    padding: '12px 26px',
    display: 'flex',
    alignItems: 'center',
    height: '100%',
    clipPath: 'polygon(6% 0%, 100% 0%, 94% 100%, 0% 100%)',
    // marginLeft: '-50px'
  },
  logoImage: {
    // width: '90px',
    width: '110px',
    height: 'auto',
    objectFit: 'contain',
  }
};
