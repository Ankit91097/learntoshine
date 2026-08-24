import React, { useState } from 'react';
import './TeacherSection.css';

const teachersData = [
  {
    id: 'sarah-jenkins',
    name: 'Sarah Jenkins',
    subject: 'GCSE English',
    experience: '5+ Years',
    status: 'Accepting Students',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80',
    description:
      'An expert in literature analysis and creative writing, Sarah inspires a genuine love for language and confident expression.',
  },
  {
    id: 'david-chen',
    name: 'David Chen',
    subject: 'GCSE Maths',
    experience: '5+ Years',
    status: 'Accepting Students',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80',
    description:
      'Specialising in algebra and geometry, David makes complex math concepts accessible and engaging for every student.',
  },
  {
    id: 'emily-watson',
    name: 'Emily Watson',
    subject: 'GCSE English',
    experience: '8+ Years',
    status: 'Accepting Students',
    image:
      'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=600&auto=format&fit=crop&q=80',
    description:
      'Focusing on textual analysis and critical thinking, Emily empowers students to achieve top marks in exam components.',
  },
];

const TeacherSection = () => {
  const [activeIndex, setActiveIndex] = useState(1); // 1 = David Chen (center default)

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? teachersData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === teachersData.length - 1 ? 0 : prev + 1));
  };

  // Helper to determine position relative to active index
  const getCardClass = (index) => {
    const diff = (index - activeIndex + teachersData.length) % teachersData.length;
    if (diff === 0) return 'teacher-card-center';
    if (diff === 1 || (diff === -2 && teachersData.length === 3)) return 'teacher-card-right';
    return 'teacher-card-left';
  };

  return (
    <section className="teacher-section" aria-label="UK-Qualified Teachers">
      {/* Background Subtle World Map Illustration */}
      <div className="teacher-world-map-bg" aria-hidden="true">
        <svg
          className="world-map-svg"
          viewBox="0 0 1000 480"
          fill="#94A3B8"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* North America */}
          <path d="M120,80 Q160,60 210,75 Q260,90 280,130 Q250,170 210,190 Q170,220 150,210 Q110,180 90,140 Q80,100 120,80 Z M60,50 Q90,30 130,45 Q120,70 80,75 Z" opacity="0.6" />
          {/* South America */}
          <path d="M220,230 Q270,230 290,270 Q300,320 270,380 Q240,430 220,440 Q200,410 200,350 Q190,290 220,230 Z" opacity="0.55" />
          {/* Europe & UK */}
          <path d="M460,70 Q510,65 540,90 Q530,130 490,140 Q460,140 440,110 Q435,85 460,70 Z M430,75 Q445,70 445,85 Q430,95 425,85 Z" opacity="0.75" />
          {/* Africa */}
          <path d="M460,160 Q520,160 550,200 Q565,260 530,330 Q490,380 460,370 Q430,320 420,250 Q420,190 460,160 Z" opacity="0.6" />
          {/* Asia */}
          <path d="M560,70 Q660,50 780,80 Q840,120 830,190 Q760,240 680,220 Q620,230 580,180 Q550,130 560,70 Z M700,220 Q740,230 750,270 Q710,290 690,260 Z" opacity="0.65" />
          {/* Australia & Oceania */}
          <path d="M780,310 Q850,300 870,340 Q860,390 800,400 Q760,380 760,340 Q760,315 780,310 Z M880,390 Q900,380 905,400 Q890,415 880,390 Z" opacity="0.6" />
          {/* Global Dotted Network Details */}
          <circle cx="210" cy="120" r="3" />
          <circle cx="480" cy="100" r="3" />
          <circle cx="440" cy="80" r="3" />
          <circle cx="680" cy="140" r="3" />
          <circle cx="810" cy="340" r="3" />
          <circle cx="500" cy="240" r="3" />
        </svg>
      </div>

      <div className="teacher-container">
        {/* Header Area */}
        <div className="teacher-header">
          <h2 className="teacher-title">
            <span className="teacher-title-dark">Dedicated Professionals, All</span>
            <span className="teacher-title-purple">UK-Qualified Teachers</span>
          </h2>

          <p className="teacher-subtitle">
            All of our tutors are dyslexia and SEND specialists who are patient,
            understanding, and supportive — "Real Teachers. Real Results."
          </p>
        </div>

        {/* Stacked Teacher Carousel */}
        <div className="teacher-carousel-wrapper">
          {/* Left Arrow Button */}
          <button
            type="button"
            className="carousel-nav-btn carousel-nav-prev"
            onClick={handlePrev}
            aria-label="Previous Teacher"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Cards Stage Container */}
          <div className="teacher-cards-stage">
            {teachersData.map((teacher, index) => {
              const cardClass = getCardClass(index);
              return (
                <div key={teacher.id} className={`teacher-card ${cardClass}`}>
                  {/* Top Image Box */}
                  <div className="teacher-image-box">
                    <img
                      src={teacher.image}
                      alt={teacher.name}
                      className="teacher-img"
                    />

                    {/* Accepting Students Badge */}
                    <div className="teacher-status-badge">
                      <span className="status-dot" aria-hidden="true" />
                      <span>{teacher.status}</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="teacher-card-body">
                    <div className="teacher-card-top-row">
                      <div className="teacher-identity">
                        <h3 className="teacher-name">{teacher.name}</h3>
                        <span className="teacher-subject">{teacher.subject}</span>
                      </div>

                      {/* Experience Badge */}
                      <div className="teacher-exp-badge">
                        <span className="exp-icon" aria-hidden="true">🎓</span>
                        <span>{teacher.experience}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="teacher-desc">{teacher.description}</p>

                    {/* Action Button */}
                    <button
                      type="button"
                      className="teacher-start-btn"
                      aria-label={`Start with ${teacher.name}`}
                    >
                      <span>Start</span>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Arrow Button */}
          <button
            type="button"
            className="carousel-nav-btn carousel-nav-next"
            onClick={handleNext}
            aria-label="Next Teacher"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TeacherSection;
