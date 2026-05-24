import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "What is your typical response time?",
      answer: "We respond to all inquiries within 24 hours during business days. For urgent requests or weekend inquiries, we aim to respond within 48 hours. You'll receive an automated confirmation email immediately after submitting your inquiry."
    },
    {
      id: 2,
      question: "Do you offer rush or emergency bookings?",
      answer: "Yes, we understand that sometimes photography needs arise unexpectedly. We offer rush booking services with a 20% premium fee for bookings made within 2 weeks of the event date, subject to availability. Contact us directly by phone for the fastest response."
    },
    {
      id: 3,
      question: "What information should I include in my inquiry?",
      answer: "To help us provide the most accurate quote and recommendations, please include: event type and date, location, estimated number of hours needed, number of guests or subjects, specific photography style preferences, and your budget range. The more details you provide, the better we can assist you."
    },
    {
      id: 4,
      question: "How far in advance should I book?",
      answer: "For weddings and major events, we recommend booking 6-12 months in advance to secure your preferred date. For portrait sessions and smaller events, 4-6 weeks advance notice is typically sufficient. However, we often accommodate shorter timelines based on availability."
    },
    {
      id: 5,
      question: "Do you travel for photography sessions?",
      answer: "Absolutely! We regularly travel for destination weddings and special events. Travel fees vary based on location and are calculated separately from photography packages. We're experienced with both domestic and international travel photography."
    },
    {
      id: 6,
      question: "What happens after I submit an inquiry?",
      answer: "After submitting your inquiry: (1) You'll receive an immediate confirmation email, (2) We'll review your requirements and check availability, (3) Within 24 hours, we'll send a detailed response with package recommendations and pricing, (4) We'll schedule a consultation call to discuss your vision, (5) Upon agreement, we'll send a contract and invoice to secure your booking."
    },
    {
      id: 7,
      question: "Can I schedule a consultation before booking?",
      answer: "Yes! We offer complimentary 30-minute consultation calls for all potential clients. This is a great opportunity to discuss your vision, ask questions, review our portfolio in detail, and ensure we're the right fit for your needs. Video consultations are available for remote clients."
    },
    {
      id: 8,
      question: "What is your cancellation and rescheduling policy?",
      answer: "We understand that plans change. Cancellations made 60+ days before the event receive a full refund minus a 10% processing fee. Cancellations 30-59 days prior receive a 50% refund. Within 30 days, deposits are non-refundable but can be applied to a future booking within 12 months. Rescheduling is free if done 30+ days in advance."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 md:mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-sm md:text-base lg:text-lg text-muted-foreground">
          Quick answers to common questions about our booking process, services, and policies.
        </p>
      </div>
      <div className="space-y-3 md:space-y-4">
        {faqs?.map((faq, index) => (
          <div
            key={faq?.id}
            className="bg-card border border-border rounded-lg overflow-hidden transition-all duration-300 hover:shadow-md"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex items-center justify-between gap-4 p-4 md:p-6 text-left transition-colors duration-300 hover:bg-muted/50"
            >
              <h3 className="text-sm md:text-base lg:text-lg font-semibold text-foreground flex-1">
                {faq?.question}
              </h3>
              <Icon
                name={openIndex === index ? "ChevronUp" : "ChevronDown"}
                size={20}
                color="var(--color-accent)"
                className="flex-shrink-0 transition-transform duration-300"
              />
            </button>
            
            {openIndex === index && (
              <div className="px-4 md:px-6 pb-4 md:pb-6">
                <p className="text-xs md:text-sm lg:text-base text-muted-foreground leading-relaxed">
                  {faq?.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 md:p-6">
        <div className="flex items-start gap-3">
          <Icon name="HelpCircle" size={20} color="var(--color-accent)" className="flex-shrink-0 mt-1" />
          <div>
            <h4 className="text-sm md:text-base font-semibold text-foreground mb-2">
              Still Have Questions?
            </h4>
            <p className="text-xs md:text-sm text-muted-foreground mb-4">
              Can't find the answer you're looking for? Our team is here to help. Reach out through the contact form above or call us directly.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+15551234567"
                className="inline-flex items-center gap-2 text-xs md:text-sm text-accent hover:text-accent/80 transition-colors duration-300 font-medium"
              >
                <Icon name="Phone" size={16} />
                Call Us
              </a>
              <a
                href="mailto:hello@clixion.com"
                className="inline-flex items-center gap-2 text-xs md:text-sm text-accent hover:text-accent/80 transition-colors duration-300 font-medium"
              >
                <Icon name="Mail" size={16} />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;