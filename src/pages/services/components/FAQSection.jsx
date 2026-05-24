import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQSection = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3 md:space-y-4">
      {faqs?.map((faq, index) => (
        <div
          key={index}
          className="bg-card rounded-sm border border-border overflow-hidden"
        >
          <button
            onClick={() => toggleFAQ(index)}
            className="w-full flex items-center justify-between p-4 md:p-6 text-left hover:bg-muted/50 transition-colors duration-200"
          >
            <h4 className="text-base md:text-lg lg:text-xl font-bold text-foreground pr-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              {faq?.question}
            </h4>
            <Icon
              name={openIndex === index ? 'ChevronUp' : 'ChevronDown'}
              size={20}
              color="var(--color-foreground)"
              className="flex-shrink-0"
            />
          </button>
          
          {openIndex === index && (
            <div className="px-4 md:px-6 pb-4 md:pb-6">
              <p className="text-sm md:text-base text-foreground/70">
                {faq?.answer}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQSection;