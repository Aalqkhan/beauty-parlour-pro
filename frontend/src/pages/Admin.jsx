import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Admin.css';

const Admin = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [appointments, setAppointments] = useState([]);
    const [services, setServices] = useState([]);
    const [staff, setStaff] = useState([]);
    const [messages, setMessages] = useState([]);
    const [stats, setStats] = useState({ total: 0, pending: 0, revenue: 0, recent: [] });
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchData();
        fetchStats();
    }, [activeTab]);

    const fetchData = async () => {
        try {
            const [appRes, servRes, staffRes, msgRes] = await Promise.all([
                axios.get('http://localhost:5000/api/admin/appointments'),
                axios.get('http://localhost:5000/api/services'),
                axios.get('http://localhost:5000/api/staff'),
                axios.get('http://localhost:5000/api/admin/messages')
            ]);
            setAppointments(appRes.data);
            setServices(servRes.data);
            setStaff(staffRes.data);
            setMessages(msgRes.data);
            setLoading(false);
        } catch (err) { console.error(err); setLoading(false); }
    };

    const fetchStats = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/admin/stats');
            setStats(res.data);
        } catch (err) { console.error(err); }
    };

    const filteredAppointments = appointments.filter(app => 
        app.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.customer_email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const updateStatus = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/admin/appointments/${id}`, { status });
            fetchData();
        } catch (err) {
            console.error(err);
        }
    };

    const deleteItem = async (type, id) => {
        if (!window.confirm(`Are you sure you want to delete this ${type}?`)) return;
        try {
            await axios.delete(`http://localhost:5000/api/admin/${type}/${id}`);
            fetchData();
        } catch (err) {
            console.error(err);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('isAdmin');
        window.location.href = '/login';
    };

    const [newService, setNewService] = useState({ name: '', category: '', description: '', price: '', duration_minutes: '' });
    const [newStaff, setNewStaff] = useState({ name: '', role: '', specialty: '' });
    const [showForm, setShowForm] = useState(false);

    const handleAddService = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/admin/services', newService);
            setNewService({ name: '', category: '', description: '', price: '', duration_minutes: '' });
            setShowForm(false);
            fetchData();
        } catch (err) { console.error(err); }
    };

    const handleAddStaff = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/admin/staff', newStaff);
            setNewStaff({ name: '', role: '', specialty: '' });
            setShowForm(false);
            fetchData();
        } catch (err) { console.error(err); }
    };

    if (loading) return <div className="container section-padding">Loading Dashboard...</div>;

    return (
        <div className="admin-container">
            <aside className="admin-sidebar">
                <div className="sidebar-logo">BEAUTY <span>PRO</span></div>
                <nav>
                    <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => {setActiveTab('overview'); setShowForm(false)}}>🏠 Overview</button>
                    <button className={activeTab === 'bookings' ? 'active' : ''} onClick={() => {setActiveTab('bookings'); setShowForm(false)}}>📅 Bookings</button>
                    <button className={activeTab === 'services' ? 'active' : ''} onClick={() => {setActiveTab('services'); setShowForm(false)}}>✨ Services</button>
                    <button className={activeTab === 'staff' ? 'active' : ''} onClick={() => {setActiveTab('staff'); setShowForm(false)}}>👥 Staff</button>
                    <button className={activeTab === 'messages' ? 'active' : ''} onClick={() => {setActiveTab('messages'); setShowForm(false)}}>💬 Messages</button>
                </nav>
                <button className="logout-btn" onClick={handleLogout}>🚪 Logout</button>
            </aside>

            <main className="admin-main">
                <header className="admin-header-title">
                    <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
                </header>

                {activeTab === 'overview' && (
                    <div className="tab-content">
                        <section className="stats-dashboard">
                            <div className="stat-card">
                                <h4>Total Appointments</h4>
                                <h2>{stats.total}</h2>
                            </div>
                            <div className="stat-card">
                                <h4>Pending</h4>
                                <h2 style={{color: '#ffd700'}}>{stats.pending}</h2>
                            </div>
                            <div className="stat-card">
                                <h4>Total Revenue</h4>
                                <h2 style={{color: '#28a745'}}>${stats.revenue.toFixed(2)}</h2>
                            </div>
                        </section>
                        
                        <div className="overview-grid">
                            <div className="recent-activity-card">
                                <h3>Recent Activity</h3>
                                <div className="activity-list">
                                    {stats.recent.map(r => (
                                        <div key={r.id} className="activity-item">
                                            <p><strong>{r.customer_name}</strong> booked {r.service_name}</p>
                                            <span className="date">{new Date(r.created_at).toLocaleDateString()}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="quick-actions-card">
                                <h3>Quick Actions</h3>
                                <button className="btn btn-primary" onClick={() => setActiveTab('bookings')}>Manage Bookings</button>
                                <button className="btn btn-secondary" onClick={() => setActiveTab('services')}>Modify Services</button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'bookings' && (
                    <div className="tab-content">
                        <div className="table-controls">
                            <input type="text" placeholder="Search by customer..." className="search-bar" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                        </div>
                        <table className="admin-table">
                            <thead>
                                <tr><th>Date</th><th>Time</th><th>Customer</th><th>Service</th><th>Action</th></tr>
                            </thead>
                            <tbody>
                                {filteredAppointments.map(app => (
                                    <tr key={app.id}>
                                        <td>{new Date(app.appointment_date).toLocaleDateString()}</td>
                                        <td>{app.appointment_time}</td>
                                        <td>{app.customer_name}</td>
                                        <td>{app.service_name}</td>
                                        <td>
                                            <select value={app.status} onChange={(e) => updateStatus(app.id, e.target.value)} className={`status-select ${app.status}`}>
                                                <option value="pending">Pending</option>
                                                <option value="confirmed">Confirmed</option>
                                                <option value="cancelled">Cancelled</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'services' && (
                    <div className="tab-content">
                        <button className="btn btn-primary" style={{marginBottom: '1rem'}} onClick={() => setShowForm(!showForm)}>
                            {showForm ? 'Cancel' : 'Add New Service'}
                        </button>
                        
                        {showForm && (
                            <form className="admin-form" onSubmit={handleAddService}>
                                <input type="text" placeholder="Service Name" value={newService.name} onChange={(e) => setNewService({...newService, name: e.target.value})} required />
                                <input type="text" placeholder="Category" value={newService.category} onChange={(e) => setNewService({...newService, category: e.target.value})} required />
                                <input type="number" placeholder="Price" value={newService.price} onChange={(e) => setNewService({...newService, price: e.target.value})} required />
                                <input type="number" placeholder="Duration (mins)" value={newService.duration_minutes} onChange={(e) => setNewService({...newService, duration_minutes: e.target.value})} required />
                                <textarea placeholder="Description" value={newService.description} onChange={(e) => setNewService({...newService, description: e.target.value})} required />
                                <button type="submit" className="btn btn-primary">Save Service</button>
                            </form>
                        )}

                        <table className="admin-table">
                            <thead>
                                <tr><th>Name</th><th>Category</th><th>Price</th><th>Action</th></tr>
                            </thead>
                            <tbody>
                                {services.map(s => (
                                    <tr key={s.id}>
                                        <td>{s.name}</td>
                                        <td>{s.category}</td>
                                        <td>${s.price}</td>
                                        <td><button onClick={() => deleteItem('services', s.id)} className="text-danger">Delete</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'staff' && (
                    <div className="tab-content">
                         <button className="btn btn-primary" style={{marginBottom: '1rem'}} onClick={() => setShowForm(!showForm)}>
                             {showForm ? 'Cancel' : 'Add New Staff'}
                         </button>

                         {showForm && (
                            <form className="admin-form" onSubmit={handleAddStaff}>
                                <input type="text" placeholder="Staff Name" value={newStaff.name} onChange={(e) => setNewStaff({...newStaff, name: e.target.value})} required />
                                <input type="text" placeholder="Role" value={newStaff.role} onChange={(e) => setNewStaff({...newStaff, role: e.target.value})} required />
                                <input type="text" placeholder="Specialty" value={newStaff.specialty} onChange={(e) => setNewStaff({...newStaff, specialty: e.target.value})} required />
                                <button type="submit" className="btn btn-primary">Save Staff</button>
                            </form>
                        )}

                        <table className="admin-table">
                            <thead>
                                <tr><th>Name</th><th>Role</th><th>Specialty</th><th>Action</th></tr>
                            </thead>
                            <tbody>
                                {staff.map(st => (
                                    <tr key={st.id}>
                                        <td>{st.name}</td>
                                        <td>{st.role}</td>
                                        <td>{st.specialty}</td>
                                        <td><button onClick={() => deleteItem('staff', st.id)} className="text-danger">Delete</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'messages' && (
                    <div className="tab-content">
                        {messages.map(m => (
                            <div key={m.id} className="message-card">
                                <h4>{m.subject} from {m.name}</h4>
                                <p><strong>Email:</strong> {m.email}</p>
                                <p>{m.message}</p>
                                <span className="date">{new Date(m.created_at).toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default Admin;
