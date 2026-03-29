import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Services.css';

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/services');
                setServices(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchServices();
    }, []);

    if (loading) return <div className="container text-center section-padding">Loading services...</div>;

    return (
        <div className="services-page">
            <section className="services-header section-padding text-center">
                <div className="container">
                    <h1 className="section-title">Our Treatments</h1>
                    <p>Discover our range of professional beauty services.</p>
                </div>
            </section>

            <section className="services-list section-padding">
                <div className="container">
                    <div className="services-grid">
                        {services.length > 0 ? (
                            services.map(service => (
                                <div key={service.id} className="service-card">
                                    <h3>{service.name}</h3>
                                    <p className="category">{service.category}</p>
                                    <p className="desc">{service.description}</p>
                                    <div className="service-footer">
                                        <span className="price">${service.price}</span>
                                        <span className="duration">{service.duration_minutes} mins</span>
                                    </div>
                                    <a href="/book" className="btn btn-primary small">Book</a>
                                </div>
                            ))
                        ) : (
                            <p className="text-center">No services found. Please check your database.</p>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;