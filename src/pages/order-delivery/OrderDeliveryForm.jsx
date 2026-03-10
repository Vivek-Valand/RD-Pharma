import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function OrderDeliveryForm() {
    const navigate = useNavigate();

    const handleSave = (e) => {
        e.preventDefault();
        alert('Delivery Assignment Saved!');
        navigate('/admin/order-delivery');
    };

    return (
        <div className="page-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <button
                    className="btn-secondary hide-on-mobile"
                    onClick={() => navigate('/admin/order-delivery')}
                    style={{ padding: '0.5rem', display: 'flex' }}
                >
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Add Delivery Assignment</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Link an existing order to a delivery assignment.</p>
                </div>
            </div>

            <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <form onSubmit={handleSave}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Order Number</label>
                            <select className="form-control" required>
                                <option value="">Select Pending Order</option>
                                <option value="ORD-001">ORD-001 - John Doe</option>
                                <option value="ORD-003">ORD-003 - Alice Williams</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Delivery Staff (Driver)</label>
                            <select className="form-control" required>
                                <option value="">Select Driver</option>
                                <option value="d1">Driver A</option>
                                <option value="d2">Driver B</option>
                            </select>
                        </div>

                        <div className="form-group full">
                            <label>Custom Delivery Note</label>
                            <textarea className="form-control" rows="3" placeholder="Special handling notes..."></textarea>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                        <button type="button" className="btn-secondary" onClick={() => navigate('/admin/order-delivery')}>Cancel</button>
                        <button type="submit" className="btn-primary" style={{ width: 'auto' }}>Assign Delivery</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default OrderDeliveryForm;
