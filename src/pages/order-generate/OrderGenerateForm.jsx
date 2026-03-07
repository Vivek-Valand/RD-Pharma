import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit } from 'lucide-react';

function OrderGenerateForm() {
    const navigate = useNavigate();

    return (
        <div className="page-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <button
                    className="btn-secondary"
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

            <form className="card glass">

                {/* Section 1 */}
                <div style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>1. Order Information</h3>
                    <div className="form-grid cols-3">
                        {/* Column 1 */}
                        <div className="form-group">
                            <label>Order No</label>
                            <input type="text" className="form-control" readOnly value="ORD-AUTO-001" style={{ background: 'var(--bg-main)' }} />
                        </div>

                        {/* Column 2 */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label>Order Date</label>
                                <input type="date" className="form-control" />
                            </div>
                            <div className="form-group">
                                <label>Order Time</label>
                                <input type="time" className="form-control" />
                            </div>
                        </div>

                        {/* Column 3 */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label>Add By</label>
                                <input type="text" className="form-control" readOnly value="Dr. Smith" style={{ background: 'var(--bg-main)' }} />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label>Add Date</label>
                                <input type="date" className="form-control" readOnly value={new Date().toISOString().split('T')[0]} style={{ background: 'var(--bg-main)' }} />
                            </div>
                            <div className="form-group">
                                <label>Add Time</label>
                                <input type="time" className="form-control" readOnly value="12:00" style={{ background: 'var(--bg-main)' }} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section 2 */}
                <div style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>2. Origin & Destination</h3>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>From Pharmacist</label>
                            <select className="form-control">
                                <option value="">Select Pharmacist</option>
                                <option value="p1">Dr. John Smith</option>
                                <option value="p2">Dr. Sarah Conner</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>To Customer</label>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <select className="form-control">
                                    <option value="">Select Customer</option>
                                    <option value="c1">Alice Williams</option>
                                    <option value="c2">Bob Johnson</option>
                                </select>
                                <button type="button" className="btn-secondary" style={{ padding: '0.5rem' }}>
                                    <Edit size={20} />
                                </button>
                            </div>
                        </div>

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
                            <label>Email ID</label>
                            <input type="email" className="form-control" placeholder="customer@example.com" />
                        </div>

                        <div className="form-group">
                            <label>Mobile No</label>
                            <input type="tel" className="form-control" placeholder="+1 234 567 8900" />
                        </div>

                        <div className="form-group full">
                            <label>Destination Note</label>
                            <textarea className="form-control" rows="3" placeholder="Customer specific delivery instructions..."></textarea>
                        </div>
                    </div>
                </div>

                {/* Section 3 */}
                <div style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>3. Delivery Details</h3>
                    <div className="form-grid">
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
                </div>

                {/* Section 4 */}
                <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>4. Additional Information</h3>
                    <div className="form-group full">
                        <label>Order Remarks</label>
                        <textarea className="form-control" rows="2" placeholder="Any final remarks..."></textarea>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                        <button type="reset" className="btn-secondary">Clear</button>
                        <button type="button" className="btn-secondary" onClick={() => navigate('/admin/order-generate')}>Cancel</button>
                        <button type="submit" className="btn-primary" style={{ width: 'auto' }}>Save Order</button>
                    </div>
                </div>

            </form>
        </div>
    );
}

export default OrderGenerateForm;
