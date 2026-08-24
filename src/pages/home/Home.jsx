import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import Button from '../../components/common/Button/Button';
import LoginModal from '../../components/common/LoginModal/LoginModal';
import BrightenFuture from '../../components/home/BrightenFuture/BrightenFuture';
import ChooseCourse from '../../components/home/ChooseCourse/ChooseCourse';
import ThreeSteps from '../../components/home/ThreeSteps/ThreeSteps';
import ChildSucceed from '../../components/home/ChildSucceed/ChildSucceed';
import TeacherSection from '../../components/home/TeacherSection/TeacherSection';
import Testimonials from '../../components/home/Testimonials/Testimonials';
import FAQ from '../../components/home/FAQ/FAQ';
import ConfidenceCTA from '../../components/home/ConfidenceCTA/ConfidenceCTA';
import heroStudentImg from '../../assets/images/home/Student with tablet.png';
import heroTutorImg from '../../assets/images/home/Bottom Right Image.png';
import heroStudyGroupImg from '../../assets/images/home/Studying detail.png';
import './Home.css';

const Home = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <div className="home-page">
      <div className="hero-section">
        {/* Top Floating Navbar */}
        <Navbar onLoginClick={() => setIsLoginModalOpen(true)} />

        {/* Login Modal Popup */}
        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
        />

      {/* Main Hero Container */}
      <div className="hero-main-container">
        {/* Left Column: Text & CTAs */}
        <div className="hero-content-col">
          {/* Top Pill Badge */}
          <div className="hero-badge">
            <span className="hero-badge-star-icon" aria-hidden="true">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="#FFFFFF">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            </span>
            <span className="hero-badge-text">Live Online GCSE Tuition</span>
          </div>

          {/* Main Headings */}
          <h1 className="hero-heading">
            <span className="hero-heading-dark">Helping Students Succeed in</span>
            <span className="hero-heading-purple">GCSE Maths &amp; English</span>
          </h1>

          {/* Description Paragraph */}
          <p className="hero-description">
            Empower your child with live weekly classes, expert tutors, and
            structured Google Classroom learning. Give them the confidence and
            support to make meaningful progress in GCSE Maths and English.
          </p>

          {/* CTA Buttons */}
          <div className="hero-cta-group">
            <Button variant="primary" className="hero-cta-book">
              Book
            </Button>
            <Button variant="outline" className="hero-cta-courses">
              View Courses
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="hero-trust-indicators">
            <div className="trust-indicator-item">
              <span className="trust-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#F59E0B">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </span>
              <span>Rated by Parents</span>
            </div>

            <div className="trust-indicator-item">
              <span className="trust-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </span>
              <span>Live Weekly Classes</span>
            </div>

            <div className="trust-indicator-item">
              <span className="trust-icon" aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#7C2D96" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <span>Small Groups</span>
            </div>
          </div>
        </div>

        {/* Right Column: Image Composition */}
        <div className="hero-image-col">
          <div className="hero-composition-wrapper">
            {/* Top Small Study Image */}
            <img
              src={heroStudyGroupImg}
              alt="Students studying together"
              className="hero-img-top"
            />

            {/* Main Student Image */}
            <img
              src={heroStudentImg}
              alt="Student learning on laptop"
              className="hero-img-main"
            />

            {/* Tall Tutor Image */}
            <img
              src={heroTutorImg}
              alt="Experienced GCSE Tutor"
              className="hero-img-tall"
            />

            {/* Floating Rating Badge */}
            <div className="hero-rating-badge">
              <div className="rating-avatar-stack">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=faces"
                  alt="Reviewer 1"
                  className="rating-avatar-img"
                />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces"
                  alt="Reviewer 2"
                  className="rating-avatar-img"
                />
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=faces"
                  alt="Reviewer 3"
                  className="rating-avatar-img"
                />
                <span className="rating-avatar-count">+2k</span>
              </div>

              <div className="rating-info">
                <div className="rating-score-row">
                  <span className="rating-number">4.9</span>
                  <span className="rating-star-icon">★</span>
                </div>
                <span className="rating-label">RATING</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics / Trust Bar */}
      <div className="hero-stats-wrapper">
        <div className="hero-stats-container">
          <div className="stat-item">
            <span className="stat-value">500+</span>
            <span className="stat-label">Students Supported</span>
          </div>

          <span className="stat-separator-dot" aria-hidden="true" />

          <div className="stat-item">
            <span className="stat-value">95%</span>
            <span className="stat-label">Parent Satisfaction</span>
          </div>

          <span className="stat-separator-dot" aria-hidden="true" />

          <div className="stat-item">
            <span className="stat-value">6+</span>
            <span className="stat-label">Weekly Live Classes</span>
          </div>

          <span className="stat-separator-dot" aria-hidden="true" />

          <div className="stat-item">
            <span className="stat-value">Experienced</span>
            <span className="stat-label">GCSE Tutors</span>
          </div>
        </div>
      </div>

      {/* Bottom Scalloped Wave Transition */}
      <div className="hero-bottom-wave" aria-hidden="true">
        <svg
          className="hero-wave-svg"
          width="100%"
          height="28"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="scallop-wave-pattern"
              x="0"
              y="0"
              width="44"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 0 22 C 10 22, 10 4, 22 4 C 34 4, 34 22, 44 22 L 44 28 L 0 28 Z"
                fill="#FEFCF4"
              />
            </pattern>
          </defs>
          <rect width="100%" height="28" fill="url(#scallop-wave-pattern)" />
        </svg>
      </div>
    </div>

    {/* Brighten Your Future Section */}
    <BrightenFuture />

    {/* Choose Your GCSE Course Section */}
    <ChooseCourse />

    {/* Start Learning in Three Simple Steps Section */}
    <ThreeSteps />

    {/* Everything Your Child Needs to Succeed Section */}
    <ChildSucceed />

    {/* Dedicated Professionals, All UK-Qualified Teachers Section */}
    <TeacherSection />

    {/* What Parents & Students Say Section */}
    <Testimonials />

    {/* Frequently Asked Questions Section */}
    <FAQ />

    {/* Give Your Child the Confidence to Succeed Section */}
    <ConfidenceCTA />

    {/* Full-Width Site Footer */}
    <Footer />
  </div>
  );
};

export default Home;
