import React from 'react';
import { Link } from 'react-router';
import logoImg from '../../../assets/images/logo.png';
import './Footer.css';

const footerNavData = {
  courses: [
    { label: 'Maths GCSE', path: '/courses' },
    { label: 'English GCSE', path: '/courses' },
    { label: 'Pricing', path: '/pricing' },
  ],
  explore: [
    { label: 'Features', path: '/features' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'Our Tutors', path: '/tutors' },
    { label: 'Success Stories', path: '/success-stories' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'FAQs', path: '/faqs' },
  ],
  support: [
    { label: 'Contact Us', path: '/contact' },
    { label: 'Booking Portal', path: '/booking' },
    { label: 'Payments', path: '/payments' },
    { label: 'Help Center', path: '/help' },
  ],
};

const Footer = () => {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-container">
        {/* Top 4-Column Navigation Area */}
        <div className="footer-top-grid">
          {/* Column 1: Company Profile, Logo, Description & Socials */}
          <div className="footer-company-col">
            <div className="footer-brand">
              <img
                src={logoImg}
                alt="Learn to Shine Logo"
                className="footer-logo-img"
              />
              <span className="footer-brand-name">
                Learn to Shine Education Ltd
              </span>
            </div>

            <p className="footer-company-desc">
              Expert-led tuition providing your child with the confidence and
              knowledge needed to excel in their academic journey.
            </p>

            {/* Social Media Circular Buttons */}
            <div className="footer-social-links" aria-label="Social Media Links">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Instagram"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/447988909563"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="WhatsApp"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Facebook"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: COURSES */}
          <div className="footer-nav-col">
            <h3 className="footer-col-heading">COURSES</h3>
            <ul className="footer-links-list">
              {footerNavData.courses.map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className="footer-nav-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: EXPLORE */}
          <div className="footer-nav-col">
            <h3 className="footer-col-heading">EXPLORE</h3>
            <ul className="footer-links-list">
              {footerNavData.explore.map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className="footer-nav-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: SUPPORT */}
          <div className="footer-nav-col">
            <h3 className="footer-col-heading">SUPPORT</h3>
            <ul className="footer-links-list">
              {footerNavData.support.map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className="footer-nav-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider 1 */}
        <div className="footer-divider" />

        {/* Middle Contact Information Row */}
        <div className="footer-contact-row">
          <div className="footer-contact-item">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#A59FB3"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <a
              href="mailto:customerservice@learntoshine.co.uk"
              className="footer-contact-link"
            >
              customerservice@learntoshine.co.uk
            </a>
          </div>

          <div className="footer-contact-item">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#A59FB3"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <a href="tel:07988909563" className="footer-contact-text">
              07988909563
            </a>
          </div>

          <div className="footer-contact-item">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#A59FB3"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="footer-contact-text">United Kingdom</span>
          </div>
        </div>

        {/* Divider 2 */}
        <div className="footer-divider" />

        {/* Bottom Legal / Copyright Row */}
        <div className="footer-bottom-row">
          <p className="footer-copyright">
            © 2026 Learn to Shine Education Ltd. All rights reserved.
          </p>

          <div className="footer-legal-links">
            <Link to="/privacy-policy" className="footer-legal-link">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="footer-legal-link">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
