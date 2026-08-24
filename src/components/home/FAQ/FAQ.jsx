import React, { useState } from 'react';
import './FAQ.css';

const faqsData = [
  {
    id: 'how-classes-work',
    question: 'How do online classes work?',
    answer:
      'Our online classes run term by term in the same way classes are planned in schools. Students simply log on to each class via there Google Classroom. You will receive the link to classes via email.',
  },
  {
    id: 'class-size',
    question: 'How many students are in each group?',
    answer:
      'We keep our class sizes strictly small (typically 4–6 students) to ensure every child gets individualized attention, regular feedback, and active participation in every lesson.',
  },
  {
    id: 'after-booking',
    question: 'What happens after booking?',
    answer:
      'Once booked, you will receive an instant confirmation email with login details, your tutor introduction, schedule, and Google Classroom invite links.',
  },
  {
    id: 'google-classroom',
    question: 'Do I need Google Classroom?',
    answer:
      'Yes, we use Google Classroom as our centralized hub for sharing homework, lesson recordings, resources, and live session links seamlessly.',
  },
  {
    id: 'switch-class',
    question: 'Can I switch my class?',
    answer:
      'Yes, subject to availability, you can easily request a schedule adjustment or switch class times by contacting our support team.',
  },
  {
    id: 'refund-policy',
    question: 'Can I get a refund?',
    answer:
      'We offer a flexible refund policy if you decide not to proceed before the term begins, or prorated credits if special circumstances arise.',
  },
  {
    id: 'missed-class',
    question: 'What happens if I miss a class?',
    answer:
      'All live sessions are recorded and uploaded to your student portal alongside lesson notes, so your child never falls behind if they miss a session.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default

  const toggleFAQ = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="faq-section" aria-label="Frequently Asked Questions">
      <div className="faq-container">
        {/* Left Column: Heading, Subtitle & Help Card */}
        <div className="faq-left-col">
          <div className="faq-heading-wrapper">
            <h2 className="faq-title">
              <span className="faq-title-dark">Frequently Asked</span>
              <span className="faq-title-purple">Questions</span>
            </h2>

            <p className="faq-subtitle">
              Everything you need to know about our online classes,
              booking process, and how we help your child shine.
            </p>
          </div>

          {/* Contact / Help Card */}
          <div className="faq-contact-card">
            <h3 className="faq-contact-title">Still have questions?</h3>
            <p className="faq-contact-desc">
              Our team is ready to help you find the perfect learning path.
            </p>
            <button
              type="button"
              className="faq-contact-btn"
              aria-label="Contact Us"
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Accordion */}
        <div className="faq-right-col" role="region" aria-label="FAQ Accordion">
          {faqsData.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.id}
                className={`faq-item ${isOpen ? 'faq-item-open' : 'faq-item-closed'}`}
              >
                <button
                  type="button"
                  className="faq-question-btn"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                >
                  <span className="faq-question-text">{faq.question}</span>

                  {/* Plus / Close Icon Indicator */}
                  <span className="faq-toggle-icon" aria-hidden="true">
                    {isOpen ? (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    ) : (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    )}
                  </span>
                </button>

                {/* Expanded Answer Content */}
                {isOpen && (
                  <div
                    id={`faq-answer-${faq.id}`}
                    className="faq-answer-content"
                    role="region"
                  >
                    <p className="faq-answer-text">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
