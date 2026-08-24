import React from 'react';
import bulbImg from '../../../assets/images/home/bulb.png';
import './BrightenFuture.css';

const featureCards = [
  {
    id: '01',
    number: '01.',
    title: ['Flexible', 'Group', 'Classes'],
    description: ['Focused attention with', 'peer interaction.'],
    bgColor: '#FFF9C7',
    icon: (
      <svg width="34" height="26" viewBox="0 0 34 26" fill="currentColor">
        {/* Center Person */}
        <circle cx="17" cy="6" r="4.2" />
        <path d="M11 22C11 17.5 13.6 14.5 17 14.5C20.4 14.5 23 17.5 23 22C23 23 22 23.5 20.8 23.5H13.2C12 23.5 11 23 11 22Z" />
        {/* Left Person */}
        <circle cx="7.5" cy="8" r="3.2" />
        <path d="M2.5 22C2.5 18.2 4.8 15.6 7.8 15.6C8.8 15.6 9.8 16 10.6 16.7C10.1 17.8 9.8 19.1 9.8 20.6V22H2.5Z" />
        {/* Right Person */}
        <circle cx="26.5" cy="8" r="3.2" />
        <path d="M31.5 22C31.5 18.2 29.2 15.6 26.2 15.6C25.2 15.6 24.2 16 23.4 16.7C23.9 17.8 24.2 19.1 24.2 20.6V22H31.5Z" />
      </svg>
    ),
  },
  {
    id: '02',
    number: '02.',
    title: ['Qualified', 'UK', 'Teachers'],
    description: ['Expert educators', 'specialising in GCSE.'],
    bgColor: '#D1B8FF',
    hasArrow: true,
    icon: (
      <svg width="30" height="26" viewBox="0 0 30 26" fill="currentColor">
        {/* Graduation Mortarboard */}
        <path d="M15 2L1 8.5L15 15L27 9.5V17H29V8.5L15 2Z" />
        {/* Cap skull base */}
        <path d="M6.5 12.8V18.2C6.5 21.6 10.3 24.2 15 24.2C19.7 24.2 23.5 21.6 23.5 18.2V12.8L15 16.8L6.5 12.8Z" />
      </svg>
    ),
  },
  {
    id: '03',
    number: '03.',
    title: ['Interactive', 'Online', 'Lessons'],
    description: ['Engaging, high-tech', 'classroom experience.'],
    bgColor: '#FFF7C2',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="currentColor">
        {/* Document / book with bookmark ribbon */}
        <path d="M5 4C5 2.34 6.34 1 8 1H20C21.66 1 23 2.34 23 4V16.5C21.8 15.6 20.4 15 19 15C15.13 15 12 18.13 12 22C12 23.1 12.25 24.1 12.7 25H8C6.34 25 5 23.66 5 22V4Z" />
        <path d="M9 1V9.5L12 7.5L15 9.5V1H9Z" fill="#FFF7C2" />
        {/* Play Circle Badge */}
        <circle cx="19.5" cy="20.5" r="6.5" />
        <polygon points="18,17.5 22.5,20.5 18,23.5" fill="#FFF7C2" />
      </svg>
    ),
  },
  {
    id: '04',
    number: '04.',
    title: ['Google', 'Classroom', 'Access'],
    description: ['Seamless organisation', 'of resources.'],
    bgColor: '#B993F5',
    icon: (
      <svg width="30" height="24" viewBox="0 0 30 24" fill="currentColor">
        {/* Classroom Frame / Board */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M2 2C0.9 2 0 2.9 0 4V20C0 21.1 0.9 22 2 22H28C29.1 22 30 21.1 30 20V4C30 2.9 29.1 2 28 2H2ZM3.5 5.5H26.5V18.5H3.5V5.5Z"
        />
        {/* People on Screen */}
        <circle cx="15" cy="9.5" r="1.8" />
        <path d="M12.5 15C12.5 13.3 13.6 12 15 12C16.4 12 17.5 13.3 17.5 15H12.5Z" />
        <circle cx="9.5" cy="10.5" r="1.3" />
        <path d="M7.8 15C7.8 13.7 8.6 12.7 9.5 12.7C10.1 12.7 10.6 13.1 11 13.7C10.7 14.1 10.5 14.5 10.5 15H7.8Z" />
        <circle cx="20.5" cy="10.5" r="1.3" />
        <path d="M22.2 15C22.2 13.7 21.4 12.7 20.5 12.7C19.9 12.7 19.4 13.1 19 13.7C19.3 14.1 19.5 14.5 19.5 15H22.2Z" />
      </svg>
    ),
  },
];

const BrightenFuture = () => {
  return (
    <section className="brighten-section" aria-label="Brighten Your Future">
      {/* Main Content Container */}
      <div className="brighten-container">
        {/* Top Two-Column Area: Large Heading & Lightbulb */}
        <div className="brighten-header-row">
          <div className="brighten-heading-col">
            <h2 className="brighten-main-heading">
              <span className="brighten-word-dark">BRIGHTEN</span>
              <span className="brighten-word-dark">YOUR</span>
              <span className="brighten-word-script">FUTURE</span>
            </h2>
          </div>

          <div className="brighten-illustration-col" aria-hidden="true">
            <div className="brighten-bulb-wrapper">
              <img
                src={bulbImg}
                alt="Lightbulb Illustration"
                className="brighten-bulb-img"
              />
            </div>
          </div>
        </div>

        {/* Feature Cards Grid (4 Cards Row) */}
        <div className="brighten-cards-grid">
          {featureCards.map((card) => (
            <div
              key={card.id}
              className="brighten-card"
              style={{ backgroundColor: card.bgColor }}
            >
              {/* Top-Left Card Icon */}
              <div className="brighten-card-icon-wrapper">{card.icon}</div>

              {/* Bottom Card Content */}
              <div className="brighten-card-bottom">
                <span className="brighten-card-number">{card.number}</span>
                <h3 className="brighten-card-title">
                  {card.title.map((line, idx) => (
                    <span key={idx} className="brighten-title-line">
                      {line}
                    </span>
                  ))}
                </h3>
                <p className="brighten-card-desc">
                  {card.description.map((line, idx) => (
                    <span key={idx} className="brighten-desc-line">
                      {line}
                    </span>
                  ))}
                </p>

                {/* Circular Arrow Button on Card 02 */}
                {card.hasArrow && (
                  <button
                    type="button"
                    className="brighten-card-arrow-btn"
                    aria-label={`Learn more about ${card.title.join(' ')}`}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#18181B"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Repeating Scalloped Wave */}
      <div className="brighten-wave-bottom" aria-hidden="true">
        <svg
          className="brighten-wave-svg"
          width="100%"
          height="24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="scallop-bottom-pattern"
              x="0"
              y="0"
              width="44"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 0 22 C 10 22, 10 4, 22 4 C 34 4, 34 22, 44 22 L 44 28 L 0 28 Z"
                fill="#FAF8FD"
              />
            </pattern>
          </defs>
          <rect width="100%" height="28" fill="url(#scallop-bottom-pattern)" />
        </svg>
      </div>
    </section>
  );
};

export default BrightenFuture;
