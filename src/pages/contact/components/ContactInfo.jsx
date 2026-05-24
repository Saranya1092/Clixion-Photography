import React from 'react';
import Icon from '../../../components/AppIcon';

const ContactInfo = () => {
  const contactMethods = [
    {
      id: 1,
      icon: "Phone",
      title: "Phone",
      value: "+91 86675 42701",
      description: "Mon-Fri 9AM-6PM EST",
      link: "tel:+918667542701"
    },
    {
      id: 2,
      icon: "Mail",
      title: "Email",
      value: "clixionphotography@gmail.com ",
      description: "Response within 24 hours",
      link: "mailto:clixionphotography@gmail.com "
    },
    {
      id: 3,
      icon: "MapPin",
      title: "Studio Location",
      value: "181/E2, Thiru.V.Ka street, Thangam Nagar, Gudiyatham, Vellore - 632602",
      description: "",
      link: "https://www.google.com/maps/place/HAP+daily/@12.9386882,78.8622751,17z/data=!3m1!4b1!4m15!1m8!3m7!1s0x3bad6d339737d883:0x908bf708335dfdfc!2sThangam+Nagar,+Sedukkarai,+Pudupet,+Bosepet,+Gudiyatham,+Tamil+Nadu+632602!3b1!8m2!3d12.9384593!4d78.8676348!16s%2Fg%2F1ptw8s1tt!3m5!1s0x3bad6d00275a781f:0x4af97fc29e71ad65!8m2!3d12.938683!4d78.867146!16s%2Fg%2F11qpp8tfl9?entry=ttu&g_ep=EgoyMDI2MDEyMS4wIKXMDSoASAFQAw%3D%3D"
    },
    {
      id: 4,
      icon: "Clock",
      title: "Business Hours",
      value: "Monday - Sunday",
      description: "9:00 AM - 6:00 PM EST",
      link: null
    }
  ];

  const socialLinks = [
    { id: 1, icon: "Instagram", url: "https://www.instagram.com/jag_raphy?igsh=MTwc2dweGtZjNvdg==", label: "Instagram" },
    { id: 2, icon: "Facebook", url: "https://facebook.com/Clixion", label: "Facebook" },
    { id: 3, icon: "Twitter", url: "https://twitter.com/Clixion", label: "Twitter" },
    { id: 4, icon: "Linkedin", url: "https://linkedin.com/company/Clixion", label: "LinkedIn" }
  ];

  return (
    <div className="space-y-8 md:space-y-10 lg:space-y-12">
      <div>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 md:mb-4">
          Get in Touch
        </h2>
        <p className="text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed">
          Ready to capture your special moments? Reach out through any of the channels below. We typically respond within 24 hours and offer flexible consultation scheduling to accommodate your needs.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {contactMethods?.map((method) => (
          <div
            key={method?.id}
            className="bg-card border border-border rounded-lg p-4 md:p-6 hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Icon name={method?.icon} size={24} color="var(--color-accent)" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">
                  {method?.title}
                </h3>
                {method?.link ? (
                  <a
                    href={method?.link}
                    className="text-sm md:text-base text-accent hover:text-accent/80 transition-colors duration-300 block mb-1 break-words"
                    target={method?.link?.startsWith('http') ? '_blank' : undefined}
                    rel={method?.link?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {method?.value}
                  </a>
                ) : (
                  <p className="text-sm md:text-base text-foreground mb-1 break-words">
                    {method?.value}
                  </p>
                )}
                <p className="text-xs md:text-sm text-muted-foreground">
                  {method?.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-card border border-border rounded-lg p-6 md:p-8">
        <h3 className="text-lg md:text-xl font-semibold text-foreground mb-4 md:mb-6">
          Connect With Us
        </h3>
        <div className="flex flex-wrap gap-3 md:gap-4">
          {socialLinks?.map((social) => (
            <a
              key={social?.id}
              href={social?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-accent/10 hover:bg-accent hover:scale-110 flex items-center justify-center transition-all duration-300 group"
              aria-label={social?.label}
            >
              <Icon
                name={social?.icon}
                size={20}
                className="text-accent group-hover:text-accent-foreground transition-colors duration-300"
              />
            </a>
          ))}
        </div>
      </div>
      <div className="bg-success/10 border border-success/20 rounded-lg p-4 md:p-6">
        <div className="flex items-start gap-3">
          <Icon name="Shield" size={20} color="var(--color-success)" className="flex-shrink-0 mt-1" />
          <div>
            <h4 className="text-sm md:text-base font-semibold text-success mb-1">
              Your Privacy Matters
            </h4>
            <p className="text-xs md:text-sm text-muted-foreground">
              All inquiries are handled with strict confidentiality. We never share your information with third parties and maintain SSL encryption for all communications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;