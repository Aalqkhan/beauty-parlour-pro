import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleNewsletter = (e) => {
        e.preventDefault();
        if (!email) return;
        setSubscribed(true);
        setTimeout(() => {
            setSubscribed(false);
            setEmail('');
        }, 3000);
    };

    return (
        <footer className="footer">
            <div className="container footer-grid">
                <div className="footer-info">
                    <h2>BEAUTY <span>PRO</span></h2>
                    <p>Experience the art of beauty in our luxury salon. We specialize in high-end skincare, hair design, and holistic wellness.</p>
                </div>
                <div className="footer-links">
                    <h3>Explore</h3>
                    <ul>
                        <li><Link to="/services">Treatments</Link></li>
                        <li><Link to="/book">Booking</Link></li>
                        <li><Link to="/contact">Gift Cards</Link></li>
                        <li><Link to="/login" className="admin-link">Staff Login</Link></li>
                    </ul>
                </div>
                <div className="footer-hours">
                    <h3>Contact</h3>
                    <p>123 Beauty Lane, Auckland</p>
                    <p>(09) 123 4567</p>
                    <div className="social-links">
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">IG</a>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">FB</a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">TW</a>
                    </div>
                </div>
                <div className="footer-newsletter">
                    <h3>Newsletter</h3>
                    {subscribed ? (
                        <p className="success-msg">Thank you for joining our list!</p>
                    ) : (
                        <>
                            <p>Join our list for exclusive offers.</p>
                            <form className="newsletter-form" onSubmit={handleNewsletter}>
                                <input 
                                    type="email" 
                                    placeholder="Email Address" 
                                    value={email} 
                                    onChange={(e) => setEmail(e.target.value)} 
                                    required 
                                />
                                <button type="submit" className="btn btn-primary btn-sm">Join</button>
                            </form>
                        </>
                    )}
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} The Beauty Parlour. All rights reserved. | <Link to="#">Privacy Policy</Link></p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
