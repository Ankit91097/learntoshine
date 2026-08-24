import React from 'react';
import './ThreeSteps.css';

const stepsData = [
  {
    number: '01',
    title: 'Choose Course',
    description:
      "Select from our GCSE Maths and English courses based on your student's learning needs.",
    isHighlighted: false,
  },
  {
    number: '02',
    title: 'Book Your Class',
    description:
      'Find a time that suits your schedule and secure your spot with our expert teachers quickly and easily.',
    isHighlighted: true,
  },
  {
    number: '03',
    title: 'Start Learning',
    description:
      'Instantly access materials, assignments, and connect with your class online to begin your journey.',
    isHighlighted: false,
  },
];

const ThreeSteps = () => {
  return (
    <section className="three-steps-section" aria-label="Start Learning in Three Simple Steps">
      {/* Faint Background Doodles */}
      <div className="three-steps-bg-doodles" aria-hidden="true">
        {/* Top-Left Star Doodle */}
        <svg className="doodle-top-left" width="140" height="140" viewBox="0 0 100 100" fill="none">
          <path
            d="M 50 10 C 52 30, 70 48, 90 50 C 70 52, 52 70, 50 90 C 48 70, 30 52, 10 50 C 30 48, 48 30, 50 10 Z"
            stroke="rgba(119, 39, 155, 0.12)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>

        {/* Top-Center Sparkle */}
        <svg className="doodle-top-center" width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path
            d="M 40 10 C 41 25, 55 39, 70 40 C 55 41, 41 55, 40 70 C 39 55, 25 41, 10 40 C 25 39, 39 25, 40 10 Z"
            stroke="rgba(119, 39, 155, 0.09)"
            strokeWidth="1.5"
          />
        </svg>

        {/* Bottom-Right Organic Flower Doodle */}
        <svg className="doodle-bottom-right" width="160" height="160" viewBox="0 0 100 100" fill="none">
          <path
            d="M 50 20 C 60 10, 80 20, 70 40 C 90 45, 90 65, 75 75 C 70 90, 50 90, 40 75 C 20 85, 10 65, 25 50 C 10 35, 30 15, 50 20 Z"
            stroke="rgba(119, 39, 155, 0.1)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Main Container */}
      <div className="three-steps-container">
        {/* Left Column: Heading */}
        <div className="three-steps-left-col">
          <h2 className="three-steps-heading">
            <span className="three-steps-heading-line">Start Learning in</span>
            <span className="three-steps-heading-line">
              <span className="three-steps-purple-word">Three </span>
              <span>Simple</span>
            </span>
            <span className="three-steps-heading-line">Steps</span>
          </h2>
        </div>

        {/* Center Decorative Purple Dot */}
        <div className="three-steps-center-dot" aria-hidden="true" />

        {/* Right Column: Three Steps Stack */}
        <div className="three-steps-right-col">
          {stepsData.map((step) => {
            if (step.isHighlighted) {
              return (
                <div key={step.number} className="three-steps-card-highlighted">
                  <div className="step-num-circle">{step.number}</div>
                  <div className="step-text-content">
                    <h3 className="step-title">{step.title}</h3>
                    <p className="step-description">{step.description}</p>
                  </div>
                </div>
              );
            }

            return (
              <div key={step.number} className="three-steps-item-plain">
                <div className="step-num-circle">{step.number}</div>
                <div className="step-text-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ThreeSteps;
