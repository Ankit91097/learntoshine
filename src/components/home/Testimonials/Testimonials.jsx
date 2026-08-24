import React from 'react';
import './Testimonials.css';

const testimonialsData = [
  {
    id: 'james-wilson',
    rating: 5,
    text: '"The tutors at Learn to Shine have completely transformed my son\'s approach to Maths. His confidence has soared!"',
    name: 'James Wilson',
    role: 'Parent • GCSE Maths',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    isOffset: false,
  },
  {
    id: 'sophia-chen',
    rating: 5,
    text: '"I used to struggle with English Literature, but the personalised sessions made every concept so clear and engaging."',
    name: 'Sophia Chen',
    role: 'Student • GCSE English',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    isOffset: true,
  },
  {
    id: 'leo-harrison',
    rating: 5,
    text: '"The flexibility of the live classes and the quality of the resources are unmatched. Highly recommend to any GCSE student!"',
    name: 'Leo Harrison',
    role: 'Student • GCSE Maths & Physics',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    isOffset: false,
  },
];

// Top image collage columns
const collageColumns = [
  // Col 1: 2 stacked images
  {
    type: 'stacked',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=300&auto=format&fit=crop&q=80',
        alt: 'Students walking in school hallway',
        height: '92px',
      },
      {
        src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300&auto=format&fit=crop&q=80',
        alt: 'Students collaborating with laptops',
        height: '92px',
      },
    ],
  },
  // Col 2: 3 stacked images
  {
    type: 'stacked',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=300&auto=format&fit=crop&q=80',
        alt: 'Young student writing in notebook',
        height: '60px',
      },
      {
        src: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=300&auto=format&fit=crop&q=80',
        alt: 'Student in library',
        height: '60px',
      },
      {
        src: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=300&auto=format&fit=crop&q=80',
        alt: 'Student listening attentively',
        height: '60px',
      },
    ],
  },
  // Col 3: 1 tall portrait
  {
    type: 'single',
    src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    alt: 'Smiling student at desk with laptop',
    height: '160px',
  },
  // Col 4: 1 tall portrait
  {
    type: 'single',
    src: 'https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=300&auto=format&fit=crop&q=80',
    alt: 'Student studying diligently from above',
    height: '170px',
  },
  // Col 5: 1 tall portrait
  {
    type: 'single',
    src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=300&auto=format&fit=crop&q=80',
    alt: 'Student revising materials',
    height: '160px',
  },
  // Col 6: 1 tall portrait
  {
    type: 'single',
    src: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300&auto=format&fit=crop&q=80',
    alt: 'Student sitting between bookshelves',
    height: '175px',
  },
  // Col 7: 3 stacked images
  {
    type: 'stacked',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=300&auto=format&fit=crop&q=80',
        alt: 'Student taking notes on tablet',
        height: '60px',
      },
      {
        src: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=300&auto=format&fit=crop&q=80',
        alt: 'Student revision desk view',
        height: '60px',
      },
      {
        src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=300&auto=format&fit=crop&q=80',
        alt: 'Young student reading',
        height: '60px',
      },
    ],
  },
  // Col 8: 2 stacked images
  {
    type: 'stacked',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=300&auto=format&fit=crop&q=80',
        alt: 'Student outdoors on campus',
        height: '100px',
      },
      {
        src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=300&auto=format&fit=crop&q=80',
        alt: 'Study group enjoying learning',
        height: '84px',
      },
    ],
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section" aria-label="What Parents & Students Say">
      <div className="testimonials-container">
        {/* Top Decorative Image Collage */}
        <div className="testimonials-collage-wrapper" aria-hidden="true">
          <div className="testimonials-collage-track">
            {collageColumns.map((col, idx) => (
              <div key={idx} className="collage-column">
                {col.type === 'single' ? (
                  <img
                    src={col.src}
                    alt={col.alt}
                    className="collage-img collage-img-single"
                    style={{ height: col.height }}
                  />
                ) : (
                  col.images.map((img, imgIdx) => (
                    <img
                      key={imgIdx}
                      src={img.src}
                      alt={img.alt}
                      className="collage-img collage-img-stacked"
                      style={{ height: img.height }}
                    />
                  ))
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Section Header */}
        <div className="testimonials-header">
          <h2 className="testimonials-title">
            <span className="testimonials-title-dark">What </span>
            <span className="testimonials-title-purple">Parents &amp; Students </span>
            <span className="testimonials-title-dark">Say</span>
          </h2>

          <p className="testimonials-subtitle">
            Discover how our personalised approach is making a real
            <br className="testimonials-br-desktop" /> difference in students' academic journeys.
          </p>
        </div>

        {/* Three Testimonial Cards Row */}
        <div className="testimonials-cards-grid">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className={`testimonial-card ${item.isOffset ? 'testimonial-card-offset' : ''}`}
            >
              {/* Star Rating */}
              <div className="testimonial-stars" aria-label="5 stars rating">
                {[...Array(item.rating)].map((_, i) => (
                  <span key={i} className="star-icon">
                    ★
                  </span>
                ))}
              </div>

              {/* Testimonial Quote */}
              <p className="testimonial-quote">{item.text}</p>

              {/* Subtle Divider */}
              <div className="testimonial-divider" />

              {/* Profile Area */}
              <div className="testimonial-profile">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="testimonial-avatar"
                />
                <div className="testimonial-profile-info">
                  <h3 className="testimonial-name">{item.name}</h3>
                  <span className="testimonial-role">{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
