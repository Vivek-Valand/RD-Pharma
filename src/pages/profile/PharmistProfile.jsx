import React, { useState } from 'react';
import { UserCircle, ShieldCheck } from 'lucide-react';

function PharmistProfile() {
    const [formData, setFormData] = useState({
        pharmistName: 'Dr. John Smith',
        ownerName: 'Robert Johnson',
        address: '123 Medical Pharmacy Ave, Suite 400',
        email: 'contact@rdpharma.com',
        mobile: '+1 555-0198',
        licenseNo: 'PHRM-8294029-TX',
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleClear = () => {
        setFormData({
            pharmistName: '',
            ownerName: '',
            address: '',
            email: '',
            mobile: '',
            licenseNo: '',
        });
    };

    const handleSave = (e) => {
        e.preventDefault();
        alert('Profile saved successfully!');
    };

    return (
        <div className="page-content">
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)' }}>Pharmacist Profile</h2>
                <p style={{ color: 'var(--text-muted)' }}>Manage your personal and business details</p>
            </div>

            <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div style={{
                    display: 'flex', alignItems: 'center', gap: '1.5rem',
                    paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)', marginBottom: '1.5rem'
                }}>
                    <div style={{
                        width: '80px', height: '80px', borderRadius: '50%',
                        background: 'var(--bg-main)', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', color: 'var(--primary)'
                    }}>
                        <UserCircle size={48} />
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{formData.pharmistName || 'Pharmacist Profile'}</h3>
                        <p style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--success)', fontSize: '0.875rem', marginTop: '0.25rem', fontWeight: '500' }}>
                            <ShieldCheck size={16} /> Verified License
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSave}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Pharmacist Name</label>
                            <input type="text" className="form-control" name="pharmistName" value={formData.pharmistName} onChange={handleInputChange} required />
                        </div>

                        <div className="form-group">
                            <label>Owner Name</label>
                            <input type="text" className="form-control" name="ownerName" value={formData.ownerName} onChange={handleInputChange} required />
                        </div>

                        <div className="form-group full">
                            <label>Address</label>
                            <textarea
                                className="form-control"
                                name="address"
                                value={formData.address}
                                onChange={handleInputChange}
                                rows="3"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Registered Email</label>
                            <input type="email" className="form-control" name="email" value={formData.email} onChange={handleInputChange} required />
                        </div>

                        <div className="form-group">
                            <label>Mobile No</label>
                            <input type="tel" className="form-control" name="mobile" value={formData.mobile} onChange={handleInputChange} required />
                        </div>

                        <div className="form-group full">
                            <label>License No</label>
                            <input type="text" className="form-control" name="licenseNo" value={formData.licenseNo} onChange={handleInputChange} required />
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                        <button type="button" className="btn-secondary" onClick={handleClear}>Clear</button>
                        <button type="button" className="btn-secondary">Cancel</button>
                        <button type="submit" className="btn-primary" style={{ width: 'auto' }}>Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default PharmistProfile;
