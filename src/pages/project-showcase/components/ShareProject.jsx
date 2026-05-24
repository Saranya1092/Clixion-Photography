import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ShareProject = ({ projectTitle }) => {
  const [copied, setCopied] = useState(false);

  const shareLinks = [
    { name: 'Facebook', icon: 'Facebook', url: 'https://facebook.com/sharer/sharer.php?u=' },
    { name: 'Twitter', icon: 'Twitter', url: 'https://twitter.com/intent/tweet?url=' },
    { name: 'LinkedIn', icon: 'Linkedin', url: 'https://www.linkedin.com/sharing/share-offsite/?url=' },
    { name: 'Pinterest', icon: 'Image', url: 'https://pinterest.com/pin/create/button/?url=' }
  ];

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location?.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = (url) => {
    window.open(url + encodeURIComponent(window.location?.href), '_blank', 'width=600,height=400');
  };

  return (
    <div className="bg-card rounded-sm p-6 md:p-8">
      <h3 className="text-lg md:text-xl font-semibold text-foreground mb-4 md:mb-6 text-center">
        Share This Project
      </h3>
      <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-4 md:mb-6">
        {shareLinks?.map((link, index) => (
          <button
            key={index}
            onClick={() => handleShare(link?.url)}
            className="w-12 h-12 md:w-14 md:h-14 rounded-sm bg-muted hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-all duration-300"
            aria-label={`Share on ${link?.name}`}
          >
            <Icon name={link?.icon} size={20} />
          </button>
        ))}
      </div>
      <Button
        variant="outline"
        size="default"
        iconName={copied ? 'Check' : 'Link'}
        iconPosition="left"
        onClick={handleCopyLink}
        fullWidth
      >
        {copied ? 'Link Copied!' : 'Copy Link'}
      </Button>
    </div>
  );
};

export default ShareProject;