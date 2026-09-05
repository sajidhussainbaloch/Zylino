import { useState, type FormEvent } from 'react';
import { SITE, PROJECT_TYPES, BUDGET_RANGES } from '../data/content';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';
import './Contact.css';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  details: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  details?: string;
}

const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/officialzylino@gmail.com';

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.details.trim()) newErrors.details = 'Project details are required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        company: formData.company || 'Not provided',
        projectType: formData.projectType || 'Not specified',
        budget: formData.budget || 'Not specified',
        details: formData.details,
        _subject: `New Project Inquiry from ${formData.name}`,
        _replyto: formData.email,
        _captcha: 'true',
        _template: 'table',
      };

      const response = await fetch(FORMSUBMIT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', company: '', projectType: '', budget: '', details: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (status === 'success') {
    return (
      <section className="contact" id="contact">
        <div className="container">
          <div className="contact__success">
            <div className="contact__success-icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="23" stroke="var(--emerald)" strokeWidth="2" />
                <path d="M15 24l6 6 12-12" stroke="var(--emerald)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="contact__success-title">Thank you.</h3>
            <p className="contact__success-text">
              Your message has been sent. We'll review it and get back to you shortly.
            </p>
            <button className="contact__success-reset" onClick={() => setStatus('idle')}>
              Send another message
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact__layout">
          <div className="contact__info">
            <ScrollReveal>
              <SectionHeading
                label="Get in touch"
                title="Start a project"
                description="Tell us about your project and we'll get back to you within 24 hours."
              />
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="contact__details">
                <div className="contact__detail">
                  <span className="contact__detail-label">Email</span>
                  <a href={`mailto:${SITE.email}`} className="contact__detail-value">
                    {SITE.email}
                  </a>
                </div>
                <div className="contact__detail">
                  <span className="contact__detail-label">Response time</span>
                  <span className="contact__detail-value">Within 24 hours</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={150}>
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              {/* Honeypot */}
              <input type="text" name="_honey" className="contact__honeypot" tabIndex={-1} autoComplete="off" />
              {/* Disable FormSubmit reCAPTCHA for cleaner UX */}
              <input type="hidden" name="_captcha" value="true" />
              <input type="hidden" name="_template" value="table" />

              <div className="contact__field">
                <label htmlFor="contact-name" className="contact__label">Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  className={`contact__input ${errors.name ? 'contact__input--error' : ''}`}
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Your name"
                  required
                />
                {errors.name && <span className="contact__error">{errors.name}</span>}
              </div>

              <div className="contact__field">
                <label htmlFor="contact-email" className="contact__label">Email *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  className={`contact__input ${errors.email ? 'contact__input--error' : ''}`}
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@company.com"
                  required
                />
                {errors.email && <span className="contact__error">{errors.email}</span>}
              </div>

              <div className="contact__field">
                <label htmlFor="contact-company" className="contact__label">Company / Business</label>
                <input
                  id="contact-company"
                  type="text"
                  name="company"
                  className="contact__input"
                  value={formData.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  placeholder="Company name (optional)"
                />
              </div>

              <div className="contact__row">
                <div className="contact__field">
                  <label htmlFor="contact-type" className="contact__label">Project Type</label>
                  <select
                    id="contact-type"
                    name="projectType"
                    className="contact__select"
                    value={formData.projectType}
                    onChange={(e) => handleChange('projectType', e.target.value)}
                  >
                    <option value="">Select type</option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-budget" className="contact__label">Budget Range</label>
                  <select
                    id="contact-budget"
                    name="budget"
                    className="contact__select"
                    value={formData.budget}
                    onChange={(e) => handleChange('budget', e.target.value)}
                  >
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range === 'Select budget range' ? '' : range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="contact-details" className="contact__label">Project Details *</label>
                <textarea
                  id="contact-details"
                  name="details"
                  className={`contact__textarea ${errors.details ? 'contact__input--error' : ''}`}
                  value={formData.details}
                  onChange={(e) => handleChange('details', e.target.value)}
                  placeholder="Tell us about your project, goals, and timeline..."
                  rows={5}
                  required
                />
                {errors.details && <span className="contact__error">{errors.details}</span>}
              </div>

              {status === 'error' && (
                <div className="contact__form-error">
                  Something went wrong. Please try again or email us directly at{' '}
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </div>
              )}

              <button
                type="submit"
                className="contact__submit"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
