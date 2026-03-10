import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function CustomerForm() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        id: '', name: '', address: '', building: '', active: true, email: '', phone: ''
    });

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleClear = () => {
        setFormData({ id: '', name: '', address: '', building: '', active: true, email: '', phone: '' });
    };

    const handleSave = (e) => {
        e.preventDefault();
        alert('Customer Saved!');
        navigate('/admin/customer-management');
    };

    return (
        <div className="page-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <button
                    className="btn-secondary hide-on-mobile"
                    onClick={() => navigate('/admin/customer-management')}
                    style={{ padding: '0.5rem', display: 'flex' }}
                >
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Add New Customer</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Enter the details of the new customer below.</p>
                </div>
            </div>

            <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <form onSubmit={handleSave}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Customer ID</label>
                            <input type="text" className="form-control" name="id" value={formData.id} onChange={handleInputChange} required />
                        </div>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" className="form-control" name="name" value={formData.name} onChange={handleInputChange} required />
                        </div>

                        <div className="form-group full">
                            <label>Address</label>
                            <input type="text" className="form-control" name="address" value={formData.address} onChange={handleInputChange} />
                        </div>

                        <div className="form-group full">
                            <label>Apartment / Building / Slote</label>
                            <input type="text" className="form-control" name="building" value={formData.building} onChange={handleInputChange} />
                        </div>

                        <div className="form-group">
                            <label>Email Address</label>
                            <input type="email" className="form-control" name="email" value={formData.email} onChange={handleInputChange} required />
                        </div>

                        <div className="form-group">
                            <label>Phone Number</label>
                            <input type="tel" className="form-control" name="phone" value={formData.phone} onChange={handleInputChange} required />
                        </div>

                        <div className="form-group full" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                            <input type="checkbox" id="active" name="active" checked={formData.active} onChange={handleInputChange} style={{ width: '1.25rem', height: '1.25rem' }} />
                            <label htmlFor="active" style={{ marginBottom: 0, cursor: 'pointer', fontSize: '1rem' }}>Is Active Customer</label>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                        <button type="button" className="btn-secondary" onClick={handleClear}>Clear</button>
                        <button type="button" className="btn-secondary" onClick={() => navigate('/admin/customer-management')}>Cancel</button>
                        <button type="submit" className="btn-primary" style={{ width: 'auto' }}>Save Customer</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CustomerForm;
