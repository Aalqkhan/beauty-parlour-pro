import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    return (
        <div className="home">
            <section className="hero">
                <div className="container hero-content">
                    <h1>Experience True Beauty</h1>
                    <p>Escape the ordinary and indulge in our premium beauty treatments tailored just for you.</p>
                    <div className="hero-btns">
                        <Link to="/book" className="btn btn-primary">Book an Appointment</Link>
                        <Link to="/services" className="btn btn-secondary">Our Services</Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="features section-padding">
                <div className="container">
                    <h2 className="section-title text-center">The Beauty Parlour Difference</h2>
                    <div className="features-grid">
                        <div className="feature-item">
                            <div className="feature-icon">🌿</div>
                            <h3>Organic Products</h3>
                            <p>We use only the finest natural and organic products for your skin and hair.</p>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">✨</div>
                            <h3>Expert Stylists</h3>
                            <p>Our team consists of internationally trained professionals with years of experience.</p>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">💆‍♀️</div>
                            <h3>Relaxing Ambience</h3>
                            <p>Step into a sanctuary designed for your ultimate comfort and rejuvenation.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="testimonials section-padding bg-light">
                <div className="container">
                    <h2 className="section-title text-center">What Our Clients Say</h2>
                    <div className="testimonials-grid">
                        <div className="testimonial-card">
                            <p>"The best facial I've ever had. My skin has never looked so radiant!"</p>
                            <div className="client-info">
                                <strong>- Sarah Jenkins</strong>
                                <span>Auckland</span>
                            </div>
                        </div>
                        <div className="testimonial-card">
                            <p>"Professional, friendly, and a stunning atmosphere. I always leave feeling like a queen."</p>
                            <div className="client-info">
                                <strong>- Emily Rose</strong>
                                <span>Newton</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

             {/* Gallery Preview */}
             <section className="gallery-preview section-padding">
                <div className="container">
                    <h2 className="section-title text-center">Follow Our Journey</h2>
                    <p className="text-center" style={{marginBottom: '2rem'}}>@TheBeautyParlour_NZ</p>
                    <div className="gallery-grid">
                        <div className="gallery-item" style={{backgroundImage: `url('file:///C:/Users/Lenovo%20T480s/.gemini/antigravity/brain/a6af90ac-93ca-4791-80c9-94a2356b1258/salon_feature_1_1774777002932.png')`}}></div>
                        <div className="gallery-item" style={{backgroundImage: `url('file:///C:/Users/Lenovo%20T480s/.gemini/antigravity/brain/a6af90ac-93ca-4791-80c9-94a2356b1258/salon_feature_2_1774777018584.png')`}}></div>
                        <div className="gallery-item placeholder"></div>
                        <div className="gallery-item placeholder"></div>
                    </div>
                </div>
            </section>

            <section className="cta-section section-padding text-center">
                <div className="container">
                    <h2>Ready for Your Transformation?</h2>
                    <p>Book your appointment today and experience the magic.</p>
                    <a href="/book" className="btn btn-primary btn-lg">Book Now</a>
                </div>
            </section>

            <section className="featured-services section-padding">
                <div className="container">
                    <h2 className="section-title text-center">Popular Services</h2>
                    <div className="services-grid">
                        <div className="service-item">
                            <div className="service-img" style={{backgroundColor: '#e9ecef'}}></div>
                            <h3>Facials</h3>
                            <p>Revitalize your skin with our professional face treatments.</p>
                        </div>
                        <div className="service-item">
                            <div className="service-img" style={{backgroundColor: '#e9ecef'}}></div>
                            <h3>Manicures</h3>
                            <p>Perfect nails for a perfect look.</p>
                        </div>
                        <div className="service-item">
                            <div className="service-img" style={{backgroundColor: '#e9ecef'}}></div>
                            <h3>Brows & Lashes</h3>
                            <p>Enhance your natural features.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
