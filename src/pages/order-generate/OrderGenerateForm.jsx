import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit } from 'lucide-react';

function OrderGenerateForm() {
    const navigate = useNavigate();
    const [selectedCustomer, setSelectedCustomer] = useState('');

    return (
        <div className="page-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <button
                    className="btn-secondary hide-on-mobile"
                    onClick={() => navigate('/admin/order-generate')}
                    style={{ padding: '0.5rem', display: 'flex' }}
                >
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Generate New Order</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Fill the sections below to create an order.</p>
                </div>
            </div>

            <form className="card">

                {/* All Fields Block Without Section Headers */}
                <div style={{ marginBottom: '2rem' }}>

                    {/* Top Row: Order Information */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid #eaeaea', paddingBottom: '1.5rem' }}>
                        <div className="form-group" style={{ flex: '1 1 180px', marginBottom: 0 }}>
                            <label>Order No</label>
                            <input type="text" className="form-control" readOnly value="ORD-AUTO-001" style={{ background: 'var(--bg-main)' }} />
                        </div>
                        <div className="form-group" style={{ flex: '1 1 100px', marginBottom: 0 }}>
                            <label>Order Date</label>
                            <input type="date" className="form-control" readOnly value={new Date().toISOString().split('T')[0]} style={{ background: 'var(--bg-main)' }} />
                        </div>
                        <div className="form-group" style={{ flex: '1 1 100px', marginBottom: 0 }}>
                            <label>Order Time</label>
                            <input type="time" className="form-control" readOnly value="12:00" style={{ background: 'var(--bg-main)' }} />
                        </div>
                        <div className="form-group" style={{ flex: '1 1 100px', marginBottom: 0 }}>
                            <label>Add By</label>
                            <input type="text" className="form-control" readOnly value="Dr. Smith" style={{ background: 'var(--bg-main)' }} />
                        </div>
                        <div className="form-group" style={{ flex: '1 1 100px', marginBottom: 0 }}>
                            <label>Add Date</label>
                            <input type="date" className="form-control" readOnly value={new Date().toISOString().split('T')[0]} style={{ background: 'var(--bg-main)' }} />
                        </div>
                        <div className="form-group" style={{ flex: '1 1 100px', marginBottom: 0 }}>
                            <label>Add Time</label>
                            <input type="time" className="form-control" readOnly value="12:00" style={{ background: 'var(--bg-main)' }} />
                        </div>
                    </div>

                    <div className="form-grid" style={{ marginBottom: '1.5rem' }}>
                        <div className="form-group">
                            <label>From Pharmacist (Order pickup)</label>
                            <input type="text" className="form-control" readOnly value="RD PHARMA MEDICAL STORE - A1" style={{ background: '#f9fafb', color: '#666', cursor: 'not-allowed' }} />
                        </div>

                        <div className="form-group">
                            <label>To Customer (Drop to)</label>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <select className="form-control" value={selectedCustomer} onChange={(e) => setSelectedCustomer(e.target.value)}>
                                    <option value="">Search customer name or mobile no...</option>
                                    <option value="c1">Alice Williams</option>
                                    <option value="c2">Bob Johnson</option>
                                </select>
                                <button type="button" className="btn-secondary" style={{ padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <span style={{ fontSize: '1.25rem', lineHeight: 1 }}>+</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {selectedCustomer && (
                        <>
                            <div className="form-grid" style={{ marginBottom: '1.5rem', backgroundColor: '#fafafa', padding: '1.5rem', borderRadius: '8px', border: '1px solid #eaeaea' }}>
                                <div className="form-group full">
                                    <label>Address</label>
                                    <input type="text" className="form-control" placeholder="123 Main St" />
                                </div>
                                <div className="form-group">
                                    <label>Landmark</label>
                                    <input type="text" className="form-control" placeholder="Near Central Park" />
                                </div>
                                <div className="form-group">
                                    <label>Suite / Building</label>
                                    <input type="text" className="form-control" placeholder="Apt 4B" />
                                </div>
                                <div className="form-group">
                                    <label>Mobile No</label>
                                    <input type="tel" className="form-control" placeholder="+1 234 567 8900" />
                                </div>
                                <div className="form-group">
                                    <label>Email ID</label>
                                    <input type="email" className="form-control" placeholder="customer@example.com" />
                                </div>
                            </div>

                            <div className="form-grid" style={{ marginBottom: '1.5rem' }}>
                                <div className="form-group">
                                    <label>Delivery Date</label>
                                    <input type="date" className="form-control" />
                                </div>
                                <div className="form-group">
                                    <label>Shift Timing</label>
                                    <select className="form-control">
                                        <option value="">Select Shift</option>
                                        <option value="morning">Morning (8AM - 12PM)</option>
                                        <option value="afternoon">Afternoon (12PM - 4PM)</option>
                                        <option value="evening">Evening (4PM - 8PM)</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Delivery Assign</label>
                                    <select className="form-control">
                                        <option value="">Select Driver</option>
                                        <option value="d1">Driver A</option>
                                        <option value="d2">Driver B</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Expected Deadline Timing</label>
                                    <input type="time" className="form-control" />
                                </div>
                            </div>
                        </>
                    )}

                    <div className="form-group full">
                        <label>Order Drop Notes (if any)</label>
                        <textarea className="form-control" rows="2" placeholder="Any final remarks..."></textarea>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                        <button type="reset" className="btn-secondary">Clear</button>
                        <button type="button" className="btn-secondary" onClick={() => navigate('/admin/order-generate')}>Cancel</button>
                        <button type="submit" className="btn-primary" style={{ width: 'auto' }}>Save & Generate Barcode Label</button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default OrderGenerateForm;
