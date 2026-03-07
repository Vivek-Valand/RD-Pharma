import React, { useState } from 'react';
import { Plus, Search, ArrowUpDown, Edit, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function OrderGenerateList() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    // Dummy data
    const [orders] = useState([
        { orderNo: 'ORD-001', date: '2026-03-01', customer: 'John Doe', amount: '$120.00', status: 'Pending' },
        { orderNo: 'ORD-002', date: '2026-03-02', customer: 'Jane Smith', amount: '$45.50', status: 'Processing' },
        { orderNo: 'ORD-003', date: '2026-03-05', customer: 'Alice Williams', amount: '$310.00', status: 'Pending' },
    ]);

    return (
        <div className="page-content">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Order Generate</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Manage and generate new pharmacy orders</p>
                </div>

                <button className="btn-primary" onClick={() => navigate('/admin/order-generate/add')} style={{ width: 'auto' }}>
                    <Plus size={20} />
                    Generate Order
                </button>
            </div>

            <div className="table-wrapper">
                <div className="table-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                    <div className="search-box glass">
                        <Search size={18} color="var(--text-muted)" />
                        <input
                            type="text"
                            placeholder="Search orders..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ width: '100%' }}
                        />
                    </div>

                    <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <ArrowUpDown size={18} />
                        <span className="hide-text-mobile">Sort</span>
                    </button>
                </div>

                <div style={{ overflowX: 'auto', width: '100%' }}>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Order No</th>
                                <th>Order Date</th>
                                <th>Customer</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order, idx) => (
                                <tr key={idx}>
                                    <td style={{ fontWeight: '500' }}>{order.orderNo}</td>
                                    <td>{order.date}</td>
                                    <td>{order.customer}</td>
                                    <td>{order.amount}</td>
                                    <td>
                                        <span className={`badge ${order.status === 'Pending' ? 'badge-danger' : 'badge-success'}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button className="btn-secondary" style={{ padding: '0.25rem', border: 'none' }}><Eye size={16} /></button>
                                            <button className="btn-secondary" style={{ padding: '0.25rem', border: 'none' }}><Edit size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {orders.length === 0 && (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No orders found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default OrderGenerateList;
