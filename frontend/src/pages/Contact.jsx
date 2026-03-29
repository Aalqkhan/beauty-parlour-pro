import React, { useState } from 'react';
import axios from 'axios';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/contact', formData);
            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (err) {
            setStatus('error');
            console.error(err);
        }
    };

    return (
        <div className="contact-page">
            <section className="contact-header section-padding text-center">
                <div className="container">
                    <h1 className="section-title">Get In Touch</h1>
                    <p>We'd love to hear from you. Send us a message below.</p>
                </div>
            </section>

            <section className="contact-content section-padding">
                <div className="container">
                    <div className="contact-grid">
                        <div className="contact-form-container">
                            {status === 'success' && <p className="success-msg">Message sent! We'll get back to you soon.</p>}
                            {status === 'error' && <p className="error-msg">Something went wrong. Please try again.</p>}
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Name</label>
                                        <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Your name" />
                                    </div>
                                    <div className="form-group">
                                        <label>Email</label>
                                        <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="your@email.com" />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Subject</label>
                                    <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="What is this about?" />
                                </div>
                                <div className="form-group">
                                    <label>Message</label>
                                    <textarea name="message" value={formData.message} onChange={handleChange} required placeholder="How can we help?" rows="5"></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary">Send Message</button>
                            </form>
                        </div>
                        
                        <div className="contact-details">
                            <div className="detail-item">
                                <h3>Location</h3>
                                <p>123 Beauty Lane, Auckland Central</p>
                            </div>
                            <div className="detail-item">
                                <h3>Hours</h3>
                                <p>Mon - Fri: 9:00am - 7:00pm</p>
                                <p>Sat: 10:00am - 4:00pm</p>
                                <p>Sun: Closed</p>
                            </div>
                            <div className="detail-item">
                                <h3>Contact</h3>
                                <p>Phone: (09) 123 4567</p>
                                <p>Email: hello@beautyparlour.co.nz</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
