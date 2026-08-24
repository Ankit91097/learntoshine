import React from 'react';
import './ChildSucceed.css';

const featuresData = [
  {
    id: 'weekly-live-classes',
    tag: 'Weekly Live Classes',
    description:
      'Interactive sessions led by expert tutors to keep your child engaged and learning on schedule.',
  },
  {
    id: 'home-learning',
    tag: 'Home Learning',
    description:
      'Independent tasks and revision resources designed to reinforce learning beyond each live lesson.',
  },
  {
    id: 'google-classroom',
    tag: 'Google Classroom',
    description:
      'Seamless integration with Google Classroom for easy access to all materials and assignments anytime.',
  },
  {
    id: 'dedicated-teachers',
    tag: 'Dedicated Teachers',
    description:
      'Dedicated teachers providing ensure continued support and success.',
  },
];

const ChildSucceed = () => {
  return (
    <section className="child-succeed-section" aria-label="Everything Your Child Needs to Succeed">
      {/* Background Decorative Large Curves */}
      <div className="child-succeed-bg-curves" aria-hidden="true">
        <svg className="succeed-curve-svg" viewBox="0 0 1440 600" fill="none" preserveAspectRatio="none">
          <path
            d="M -100 200 C 300 50, 700 450, 1100 150 C 1300 0, 1500 100, 1600 250"
            stroke="rgba(119, 39, 155, 0.06)"
            strokeWidth="2.5"
          />
          <path
            d="M -50 450 C 250 550, 600 200, 1000 480 C 1250 650, 1450 300, 1550 400"
            stroke="rgba(119, 39, 155, 0.05)"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="child-succeed-inner">
        {/* Top Area: Heading & Parent/Child Sketch Illustration */}
        <div className="child-succeed-top-row">
          <div className="child-succeed-heading-col">
            <h2 className="child-succeed-heading">
              <span>Everything Your Child</span>
              <span>
                Needs to <span className="child-succeed-purple-word">Succeed</span>
              </span>
            </h2>
          </div>

          {/* Line-Art Parent/Teacher Guiding Child Illustration */}
          <div className="child-succeed-illustration-col" aria-hidden="true">
            <svg
              className="child-succeed-sketch-svg"
              viewBox="0 0 320 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Teacher/Parent Figure Outline */}
              <path
                d="M 230 45 C 240 45, 255 58, 255 78 C 255 102, 238 118, 222 118 C 206 118, 198 102, 198 78 C 198 58, 215 45, 230 45 Z"
                stroke="#6B7280"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {/* Parent Hair & Face Details */}
              <path
                d="M 205 60 C 215 50, 245 50, 252 65 M 200 78 C 205 110, 210 135, 220 145 M 255 78 C 258 110, 255 135, 248 145"
                stroke="#6B7280"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Parent Body / Shoulders */}
              <path
                d="M 195 125 C 180 140, 170 170, 168 205 M 252 125 C 275 145, 285 175, 288 210"
                stroke="#6B7280"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {/* Parent Arm Guiding Child */}
              <path
                d="M 205 145 C 215 165, 235 185, 255 195 C 265 200, 275 195, 285 185 M 240 185 L 260 200"
                stroke="#6B7280"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* Student Figure Outline */}
              <path
                d="M 145 75 C 158 75, 172 90, 172 110 C 172 132, 158 145, 142 145 C 126 145, 118 132, 118 110 C 118 90, 132 75, 145 75 Z"
                stroke="#6B7280"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {/* Student Body & Collar */}
              <path
                d="M 118 145 C 105 160, 95 180, 92 215 M 165 145 C 175 165, 182 185, 185 215"
                stroke="#6B7280"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {/* Student Arm Writing */}
              <path
                d="M 112 170 C 125 180, 142 195, 150 205 M 150 205 L 140 220 L 155 218 Z"
                stroke="#6B7280"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Desk & Open Book */}
              <path
                d="M 80 215 L 295 215 M 120 215 L 180 205 L 220 215 L 160 225 Z"
                stroke="#6B7280"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Horizontal Extending Cards Track */}
        <div className="child-succeed-track-wrapper">
          <div className="child-succeed-cards-track">
            {featuresData.map((feature) => (
              <div key={feature.id} className="succeed-card">
                {/* Top Rounded Tag */}
                <div className="succeed-card-tag">{feature.tag}</div>

                {/* Bottom Content: Description + Purple Diagonal Arrow */}
                <div className="succeed-card-bottom">
                  <p className="succeed-card-desc">{feature.description}</p>

                  <div className="succeed-card-arrow-btn" aria-hidden="true">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#77279B"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChildSucceed;
