// Home.jsx
import React, { useState, useEffect } from 'react';
import './home.css';

const DscetHome = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFacility, setActiveFacility] = useState(0);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const heroSlides = [
    'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1950&q=80',
    'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1950&q=80',
    'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1950&q=80'
  ];

  const facilities = [
    { name: 'Smart Classrooms', description: 'State-of-the-art digital learning environments equipped with interactive boards, high-speed internet, and modern audio-visual systems.', image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80' },
    { name: 'Research Labs', description: 'Advanced research facilities with cutting-edge equipment for innovative projects and discoveries.', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80' },
    { name: 'Central Library', description: 'Comprehensive collection of books, journals, and digital resources with study areas for academic excellence.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80' },
    { name: 'Sports Complex', description: 'World-class sports facilities including gymnasium, swimming pool, and courts for various games.', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80' }
  ];

  const testimonials = [
    { content: "DSCET transformed my career prospects completely. The faculty's dedication and practical approach prepared me for industry challenges.", name: "Priya Sharma", role: "Software Engineer at Google", image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=256&q=80" },
    { content: "The research opportunities at DSCET helped me develop innovative solutions that are now being used in the industry.", name: "Rajesh Kumar", role: "Research Scientist at ISRO", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80" },
    { content: "The holistic education at DSCET enhanced my technical skills and leadership qualities.", name: "Anita Reddy", role: "Entrepreneur & CEO", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=256&q=80" }
  ];

  // Auto slide hero
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Auto rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = (e) => {
    e.stopPropagation();
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="dscet-home">
      {/* Header */}
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
    <div className="logo">
  <img src="/2662_logo-removebg-preview.png" alt="DSCET Logo" className="logo-img" />
  <div className="logo-text">
    {window.innerWidth <= 768 && !isScrolled 
      ? "DSCET" 
      : "Dhanalakshmi Srinivasan College of Engineering & Technology"}
  </div>
</div>


          <nav className="nav">
            <a href="#home" className="active">Home</a>
            <a href="#about">About</a>
            <a href="#departments">Departments</a>
            <a href="#facilities">Facilities</a>
            <a href="#admissions">Admissions</a>
            <a href="#contact">Contact</a>
            <a href="#apply" className="nav-cta">Apply Now</a>
          </nav>
          <button className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu} aria-label="Toggle menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className={`nav-mobile-overlay ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}></div>
      <nav className={`nav-mobile ${isMenuOpen ? 'active' : ''}`}>
        <div className="nav-mobile-header">
          <div className="nav-mobile-logo">
            <div className="logo-icon">DS</div>
            <div className="logo-text">DSCET</div>
          </div>
          <button className="nav-mobile-close" onClick={() => setIsMenuOpen(false)} aria-label="Close menu">✕</button>
        </div>
        <div className="nav-mobile-menu">
          <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About Us</a>
          <a href="#departments" onClick={() => setIsMenuOpen(false)}>Departments</a>
          <a href="#facilities" onClick={() => setIsMenuOpen(false)}>Facilities</a>
          <a href="#admissions" onClick={() => setIsMenuOpen(false)}>Admissions</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          <a href="#apply" className="nav-mobile-cta" onClick={() => setIsMenuOpen(false)}>Apply Now</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-background">
          {heroSlides.map((slide, index) => (
            <div key={index} className={`hero-slide ${index === activeHeroSlide ? 'active' : ''}`} style={{ backgroundImage: `url(${slide})` }} />
          ))}
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Excellence in Engineering Education</h1>
          <p className="hero-subtitle">Empowering future engineers with cutting-edge technology, innovative research, and world-class faculty.</p>
          <div className="hero-buttons">
            <button className="cta-button">Explore Programs</button>
            <button className="outline-button">Virtual Tour</button>
          </div>
        </div>
        <div className="hero-dots">
          {heroSlides.map((_, index) => (
            <button key={index} className={index === activeHeroSlide ? 'active' : ''} onClick={() => setActiveHeroSlide(index)} />
          ))}
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <div className="container">
          <div className="section-header">
            <h2>About DSCET</h2>
            <p>Leading the way in engineering education with excellence, innovation, and student success</p>
          </div>
          <div className="about-content">
            <div className="about-card">
              <h3>Our Mission</h3>
              <p>To provide world-class engineering education that prepares students for successful careers and lifelong learning.</p>
              <div className="achievements">
                <div className="achievement"><span className="achievement-number">25+</span><span className="achievement-label">Years of Excellence</span></div>
                <div className="achievement"><span className="achievement-number">5000+</span><span className="achievement-label">Alumni Worldwide</span></div>
                <div className="achievement"><span className="achievement-number">95%</span><span className="achievement-label">Placement Rate</span></div>
              </div>
            </div>
            <div className="about-features">
              <h3>Why Choose DSCET?</h3>
              <div className="feature-list">
                <div className="feature-item"><div className="feature-content"><h4>Industry-Focused Curriculum</h4><p>Programs designed with industry input to ensure job-ready graduates.</p></div></div>
                <div className="feature-item"><div className="feature-content"><h4>Expert Faculty</h4><p>Learn from experienced professors and industry professionals.</p></div></div>
                <div className="feature-item"><div className="feature-content"><h4>State-of-the-Art Labs</h4><p>Access to cutting-edge equipment and research facilities.</p></div></div>
                <div className="feature-item"><div className="feature-content"><h4>Global Opportunities</h4><p>International collaborations and exchange programs.</p></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="departments" id="departments">
        <div className="container">
          <div className="section-header">
            <h2>Our Departments</h2>
            <p>Explore our diverse range of engineering programs designed to meet industry demands</p>
          </div>
          <div className="departments-grid">
            <div className="department-card"><h3>Computer Science Engineering</h3><p>Software development, AI, machine learning, and data science</p><button className="department-btn">Learn More</button></div>
            <div className="department-card"><h3>Electrical & Electronics</h3><p>Power systems, electronics, automation, and renewable energy</p><button className="department-btn">Learn More</button></div>
            <div className="department-card"><h3>Mechanical Engineering</h3><p>Design, manufacturing, robotics, and automotive engineering</p><button className="department-btn">Learn More</button></div>
            <div className="department-card"><h3>Civil Engineering</h3><p>Construction, infrastructure, and structural engineering</p><button className="department-btn">Learn More</button></div>
            <div className="department-card"><h3>Electronics & Communication</h3><p>Telecommunications, embedded systems, and signal processing</p><button className="department-btn">Learn More</button></div>
            <div className="department-card"><h3>Chemical Engineering</h3><p>Process engineering, biotechnology, and materials science</p><button className="department-btn">Learn More</button></div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="facilities" id="facilities">
        <div className="container">
          <div className="section-header">
            <h2>World-Class Facilities</h2>
            <p>Experience learning in our state-of-the-art infrastructure</p>
          </div>
          <div className="facilities-showcase">
            <div className="facilities-content">
              <div className="facility-active">
                <h3>{facilities[activeFacility].name}</h3>
                <p>{facilities[activeFacility].description}</p>
              </div>
              <div className="facilities-list">
                {facilities.map((facility, index) => (
                  <div key={index} className={`facility-item ${index === activeFacility ? 'active' : ''}`} onClick={() => setActiveFacility(index)}>
                    <div className="facility-name">{facility.name}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="facilities-visual">
              <div className="visual-container">
                {facilities.map((facility, index) => (
                  <div key={index} className={`visual-item ${index === activeFacility ? 'active' : ''}`} style={{ backgroundImage: `url(${facility.image})` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials" id="testimonials">
        <div className="container">
          <div className="section-header"><h2>What Our Students Say</h2><p>Hear from our successful alumni and current students</p></div>
          <div className="testimonials-container">
            {testimonials.map((testimonial, index) => (
              <div key={index} className={`testimonial ${index === activeTestimonial ? 'active' : ''}`}>
                <div className="testimonial-content">{testimonial.content}</div>
                <div className="testimonial-author">
                  <img src={testimonial.image} alt={testimonial.name} />
                  <div><h4>{testimonial.name}</h4><p>{testimonial.role}</p></div>
                </div>
              </div>
            ))}
          </div>
          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button key={index} className={index === activeTestimonial ? 'active' : ''} onClick={() => setActiveTestimonial(index)} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo"><div className="logo-icon">DS</div><h3>DSCET</h3></div>
              <p>Leading engineering education with excellence and innovation.</p>
              <div className="social-links">
                <a href="#">Email</a>
                <a href="#">Phone</a>
                <a href="#">Location</a>
                <a href="#">Website</a>
              </div>
            </div>
            <div className="footer-section"><h3>Quick Links</h3><ul><li><a href="#about">About Us</a></li><li><a href="#departments">Departments</a></li><li><a href="#admissions">Admissions</a></li><li><a href="#facilities">Facilities</a></li></ul></div>
            <div className="footer-section"><h3>Departments</h3><ul><li><a href="#">Computer Science</a></li><li><a href="#">Mechanical</a></li><li><a href="#">Electrical</a></li><li><a href="#">Civil</a></li></ul></div>
            <div className="footer-section"><h3>Contact Info</h3><p>Perambalur, Tamil Nadu, India</p><p>+91 4328 220 555</p><p>info@dscet.ac.in</p></div>
          </div>
          <div className="footer-bottom"><p>&copy; 2024 Dhanalakshmi Srinivasan College of Engineering & Technology. All rights reserved.</p></div>
        </div>
      </footer>
    </div>
  );
};

export default DscetHome;
