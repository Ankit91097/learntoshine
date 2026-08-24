import React from 'react';
import './ChooseCourse.css';

const courses = [
  {
    id: 'maths',
    title: 'GCSE Maths',
    tags: [
      'Live Classes',
      'Pay Termly',
      'All Exam Boards',
      'UK National Curriculum',
    ],
    price: 'From £18.75 / lesson',
    location: 'Online • UK',
  },
  {
    id: 'english',
    title: 'GCSE English',
    tags: [
      'Live Classes',
      'Pay Termly',
      'All Exam Boards',
      'UK National Curriculum',
    ],
    price: 'From £18.75 / lesson',
    location: 'Online • UK',
  },
];

const ChooseCourse = () => {
  return (
    <section className="choose-course-section" aria-label="Choose Your GCSE Course">
      <div className="choose-course-container">
        {/* Section Header */}
        <div className="choose-course-header">
          <h2 className="choose-course-title">
            <span className="choose-course-title-dark">Choose Your </span>
            <span className="choose-course-title-purple">GCSE Course</span>
          </h2>
          <p className="choose-course-subtitle">
            Expert-led tuition designed to build confidence, mastery, and exam
            <br className="choose-course-br-desktop" /> readiness.
          </p>
        </div>

        {/* Two Course Cards Grid */}
        <div className="choose-course-grid">
          {courses.map((course) => (
            <div key={course.id} className="course-card">
              {/* Card Top: Icon & Title */}
              <div className="course-card-top">
                {/* Purple Math / Calculator Icon in Light Blue-Lavender Box */}
                <div className="course-icon-badge" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#77279B"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="4" y="2" width="16" height="20" rx="3" />
                    <line x1="8" y1="7" x2="16" y2="7" />
                    <line x1="8" y1="12" x2="11" y2="12" />
                    <line x1="13" y1="12" x2="16" y2="12" />
                    <line x1="8" y1="16" x2="11" y2="16" />
                    <line x1="13" y1="16" x2="16" y2="16" />
                    <line x1="14.5" y1="14.5" x2="14.5" y2="17.5" />
                  </svg>
                </div>

                <h3 className="course-card-title">{course.title}</h3>

                {/* Course Tags */}
                <div className="course-tags-wrapper">
                  {course.tags.map((tag, idx) => (
                    <span key={idx} className="course-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Divider */}
              <div className="course-card-divider" />

              {/* Card Bottom: Price & CTA */}
              <div className="course-card-bottom">
                <div className="course-price-col">
                  <span className="course-price-text">{course.price}</span>
                  <span className="course-location-text">{course.location}</span>
                </div>

                <button
                  type="button"
                  className="course-book-btn"
                  aria-label={`Book ${course.title}`}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChooseCourse;
