import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Booking.css';

const Booking = () => {
    const [services, setServices] = useState([]);
    const [staff, setStaff] = useState([]);
    const [formData, setFormData] = useState({
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        service_id: '',
        staff_id: '',
        appointment_date: '',
        appointment_time: ''
    });
    const [status, setStatus] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [servicesRes, staffRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/services'),
                    axios.get('http://localhost:5000/api/staff')
                ]);
                setServices(servicesRes.data);
                setStaff(staffRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Final check for empty staff_id
        const submitData = {
            ...formData,
            staff_id: formData.staff_id === "" ? null : formData.staff_id
        };

        try {
            console.log('Submitting booking:', submitData);
            await axios.post('http://localhost:5000/api/appointments', submitData);
            setStatus('success');
            setFormData({
                customer_name: '',
                customer_email: '',
                customer_phone: '',
                service_id: '',
                staff_id: '',
                appointment_date: '',
                appointment_time: ''
            });
        } catch (err) {
            console.error('Booking Error:', err.response?.data || err.message);
            setStatus('error');
        }
    };

    return (
        <div className="booking-page section-padding">
            <div className="container">
                <div className="booking-container">
                    <div className="booking-info">
                        <h1>Book Your Session</h1>
                        <p>Fill out the form to reserve your spot. We'll confirm your appointment via email.</p>
                        {status === 'success' && <p className="success-msg">Appointment booked successfully! We'll see you soon.</p>}
                        {status === 'error' && <p className="error-msg">Something went wrong. Please try again.</p>}
                    </div>

                    <form className="booking-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" name="customer_name" value={formData.customer_name} onChange={handleChange} required placeholder="Enter your name" />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" name="customer_email" value={formData.customer_email} onChange={handleChange} required placeholder="your@email.com" />
                            </div>
                            <div className="form-group">
                                <label>Phone</label>
                                <input type="tel" name="customer_phone" value={formData.customer_phone} onChange={handleChange} required placeholder="Phone number" />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Select Service</label>
                                <select name="service_id" value={formData.service_id} onChange={handleChange} required>
                                    <option value="">Choose a service...</option>
                                    {services.map(s => <option key={s.id} value={s.id}>{s.name} - ${s.price}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Select Therapist (Optional)</label>
                                <select name="staff_id" value={formData.staff_id} onChange={handleChange}>
                                    <option value="">Any Staff Member</option>
                                    {staff.map(st => <option key={st.id} value={st.id}>{st.name}</option>)}
                                </select>
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Date</label>
                                <input type="date" name="appointment_date" value={formData.appointment_date} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Time</label>
                                <input type="time" name="appointment_time" value={formData.appointment_time} onChange={handleChange} required />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary btn-block">Confirm Booking</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Booking;
