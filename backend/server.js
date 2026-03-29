const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// 1. Get all services
app.get('/api/services', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM services');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Add an appointment
app.post('/api/appointments', async (req, res) => {
    let { customer_name, customer_email, customer_phone, service_id, staff_id, appointment_date, appointment_time } = req.body;
    
    // Handle optional staff_id
    if (staff_id === "") staff_id = null;
    
    console.log('Received booking request:', { customer_name, customer_email, service_id, staff_id, appointment_date, appointment_time });
    
    try {
        const [result] = await db.query(
            'INSERT INTO appointments (customer_name, customer_email, customer_phone, service_id, staff_id, appointment_date, appointment_time) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [customer_name, customer_email, customer_phone, service_id, staff_id, appointment_date, appointment_time]
        );
        console.log('Booking successful, ID:', result.insertId);
        res.status(201).json({ message: 'Appointment booked successfully', id: result.insertId });
    } catch (err) {
        console.error('DATABASE ERROR:', err);
        res.status(500).json({ error: err.message });
    }
});

// 3. Get all staff
app.get('/api/staff', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM staff');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. Contact Form Submission
app.post('/api/contact', async (req, res) => {
    const { name, email, subject, message } = req.body;
    console.log('Received message from:', name, email);
    try {
        await db.query(
            'INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
            [name, email, subject, message]
        );
        console.log('Message saved successfully');
        res.status(201).json({ message: 'Message sent successfully' });
    } catch (err) {
        console.error('CONTACT ERROR:', err);
        res.status(500).json({ error: err.message });
    }
});

// 5. Admin: Get all appointments
app.get('/api/admin/appointments', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT a.*, s.name as service_name, st.name as staff_name 
            FROM appointments a
            LEFT JOIN services s ON a.service_id = s.id
            LEFT JOIN staff st ON a.staff_id = st.id
            ORDER BY a.appointment_date DESC, a.appointment_time DESC
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update Appointment Status
app.put('/api/admin/appointments/:id', async (req, res) => {
    const { status } = req.body;
    try {
        await db.query('UPDATE appointments SET status = ? WHERE id = ?', [status, req.params.id]);
        res.json({ message: 'Status updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Service Management
app.get('/api/admin/services', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM services');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/admin/services', async (req, res) => {
    const { name, category, description, price, duration_minutes } = req.body;
    try {
        await db.query('INSERT INTO services (name, category, description, price, duration_minutes) VALUES (?, ?, ?, ?, ?)', [name, category, description, price, duration_minutes]);
        res.status(201).json({ message: 'Service added' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/admin/services/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM services WHERE id = ?', [req.params.id]);
        res.json({ message: 'Service deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Staff Management
app.get('/api/admin/staff', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM staff');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/admin/staff', async (req, res) => {
    const { name, role, specialty } = req.body;
    try {
        await db.query('INSERT INTO staff (name, role, specialty) VALUES (?, ?, ?)', [name, role, specialty]);
        res.status(201).json({ message: 'Staff added' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/admin/staff/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM staff WHERE id = ?', [req.params.id]);
        res.json({ message: 'Staff deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Contact Messages
app.get('/api/admin/messages', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM contact_messages ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Dashboard Stats
app.get('/api/admin/stats', async (req, res) => {
    try {
        const [totalBookings] = await db.query('SELECT COUNT(*) as count FROM appointments');
        const [pendingBookings] = await db.query('SELECT COUNT(*) as count FROM appointments WHERE status = "pending"');
        const [totalRevenue] = await db.query('SELECT SUM(s.price) as revenue FROM appointments a JOIN services s ON a.service_id = s.id WHERE a.status = "confirmed"');
        const [recentActivity] = await db.query('SELECT * FROM appointments ORDER BY created_at DESC LIMIT 5');
        
        res.json({
            total: totalBookings[0].count,
            pending: pendingBookings[0].count,
            revenue: totalRevenue[0].revenue || 0,
            recent: recentActivity
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});