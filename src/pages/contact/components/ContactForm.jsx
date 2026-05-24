import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    serviceType: '',
    eventDate: '',
    budget: '',
    message: '',
    newsletter: false,
    terms: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const serviceOptions = [
    { value: 'wedding', label: 'Wedding Photography', description: 'Full day coverage with engagement session' },
    { value: 'portrait', label: 'Portrait Session', description: 'Individual or family portraits' },
    { value: 'commercial', label: 'Commercial Photography', description: 'Product and business photography' },
    { value: 'event', label: 'Event Coverage', description: 'Corporate and private events' },
    { value: 'landscape', label: 'Landscape Photography', description: 'Nature and architectural photography' },
    { value: 'other', label: 'Other Services', description: 'Custom photography needs' }
  ];

  const budgetOptions = [
    { value: 'under-1000', label: 'Under $1,000' },
    { value: '1000-2500', label: '$1,000 - $2,500' },
    { value: '2500-5000', label: '$2,500 - $5,000' },
    { value: '5000-10000', label: '$5,000 - $10,000' },
    { value: 'over-10000', label: 'Over $10,000' },
    { value: 'flexible', label: 'Flexible / Not Sure' }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.firstName?.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData?.lastName?.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s\-()]+$/?.test(formData?.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData?.serviceType) {
      newErrors.serviceType = 'Please select a service type';
    }

    if (!formData?.message?.trim()) {
      newErrors.message = 'Please tell us about your project';
    } else if (formData?.message?.trim()?.length < 20) {
      newErrors.message = 'Please provide more details (minimum 20 characters)';
    }

    if (!formData?.terms) {
      newErrors.terms = 'You must agree to the terms and conditions';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors)?.length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        serviceType: '',
        eventDate: '',
        budget: '',
        message: '',
        newsletter: false,
        terms: false
      });
      
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 2000);
  };

  if (submitSuccess) {
    return (
      <div className="bg-success/10 border border-success/20 rounded-lg p-6 md:p-8 lg:p-10 text-center">
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4 md:mb-6">
          <svg className="w-8 h-8 md:w-10 md:h-10 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-3 md:mb-4">
          Thank You for Reaching Out!
        </h3>
        <p className="text-sm md:text-base lg:text-lg text-muted-foreground mb-6 md:mb-8">
          We've received your inquiry and will respond within 24 hours. Check your email for a confirmation message with next steps.
        </p>
        <Button
          variant="default"
          onClick={() => setSubmitSuccess(false)}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 md:mb-4">
          Book a Consultation
        </h2>
        <p className="text-sm md:text-base lg:text-lg text-muted-foreground">
          Fill out the form below and we'll get back to you within 24 hours to discuss your photography needs.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <Input
          label="First Name"
          type="text"
          name="firstName"
          placeholder="John"
          value={formData?.firstName}
          onChange={handleChange}
          error={errors?.firstName}
          required
        />
        <Input
          label="Last Name"
          type="text"
          name="lastName"
          placeholder="Doe"
          value={formData?.lastName}
          onChange={handleChange}
          error={errors?.lastName}
          required
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <Input
          label="Email Address"
          type="email"
          name="email"
          placeholder="john.doe@example.com"
          value={formData?.email}
          onChange={handleChange}
          error={errors?.email}
          description="We'll send confirmation to this email"
          required
        />
        <Input
          label="Phone Number"
          type="tel"
          name="phone"
          placeholder="+1 (555) 123-4567"
          value={formData?.phone}
          onChange={handleChange}
          error={errors?.phone}
          description="For urgent inquiries"
          required
        />
      </div>
      <Select
        label="Service Type"
        placeholder="Select a service"
        options={serviceOptions}
        value={formData?.serviceType}
        onChange={(value) => handleSelectChange('serviceType', value)}
        error={errors?.serviceType}
        description="Choose the photography service you're interested in"
        required
        searchable
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <Input
          label="Event Date (Optional)"
          type="date"
          name="eventDate"
          value={formData?.eventDate}
          onChange={handleChange}
          description="Approximate date if known"
          min={new Date()?.toISOString()?.split('T')?.[0]}
        />
        <Select
          label="Budget Range (Optional)"
          placeholder="Select your budget"
          options={budgetOptions}
          value={formData?.budget}
          onChange={(value) => handleSelectChange('budget', value)}
          description="Helps us recommend suitable packages"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Tell Us About Your Project <span className="text-destructive">*</span>
        </label>
        <textarea
          name="message"
          rows={6}
          placeholder="Share details about your event, vision, location, number of guests, special requirements, or any questions you have..."
          value={formData?.message}
          onChange={handleChange}
          className={`w-full px-4 py-3 rounded-lg border ${
            errors?.message ? 'border-destructive' : 'border-border'
          } bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300 resize-none`}
        />
        {errors?.message && (
          <p className="mt-2 text-sm text-destructive">{errors?.message}</p>
        )}
        <p className="mt-2 text-xs text-muted-foreground">
          Minimum 20 characters. The more details you provide, the better we can assist you.
        </p>
      </div>
      <div className="space-y-4">
        <Checkbox
          label="Subscribe to newsletter for photography tips and special offers"
          checked={formData?.newsletter}
          onChange={handleChange}
          name="newsletter"
        />
        <Checkbox
          label="I agree to the terms and conditions and privacy policy"
          description="Required to process your inquiry"
          checked={formData?.terms}
          onChange={handleChange}
          name="terms"
          error={errors?.terms}
          required
        />
      </div>
      <div className="bg-muted/50 border border-border rounded-lg p-4 md:p-6">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-1">
              What Happens Next?
            </h4>
            <ul className="text-xs md:text-sm text-muted-foreground space-y-1">
              <li>• You'll receive an email confirmation immediately</li>
              <li>• We'll review your inquiry and respond within 24 hours</li>
              <li>• We'll schedule a consultation call to discuss your needs</li>
              <li>• You'll receive a custom quote and package recommendations</li>
            </ul>
          </div>
        </div>
      </div>
      <Button
        type="submit"
        variant="default"
        size="lg"
        loading={isSubmitting}
        iconName="Send"
        iconPosition="right"
        fullWidth
        className="mt-6"
      >
        {isSubmitting ? 'Sending...' : 'Send Inquiry'}
      </Button>
      <p className="text-xs text-center text-muted-foreground">
        Need immediate assistance? Call us at{' '}
        <a href="tel:+15551234567" className="text-accent hover:text-accent/80 transition-colors duration-300">
          +1 (555) 123-4567
        </a>
        {' '}or email{' '}
        <a href="mailto:hello@clixion.com" className="text-accent hover:text-accent/80 transition-colors duration-300">
          hello@clixion.com
        </a>
      </p>
    </form>
  );
};

export default ContactForm;