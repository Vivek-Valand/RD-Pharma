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

    const filteredOrders = orders.filter(o =>
        o.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.customer.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid #eaeaea', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', flex: 1, width: '100%', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #eaeaea', padding: '0.4rem 0.75rem', borderRadius: '6px', fontSize: '0.9rem', width: '250px' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.5rem' }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            <input type="text" placeholder="Search orders..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ border: 'none', outline: 'none', width: '100%', color: '#333' }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #eaeaea', padding: '0 0.5rem', borderRadius: '6px', fontSize: '0.9rem', color: '#666', backgroundColor: '#fff', cursor: 'pointer' }}>
                            <select style={{ border: 'none', outline: 'none', background: 'transparent', padding: '0.5rem', color: '#555', cursor: 'pointer', appearance: 'none', paddingRight: '2rem' }}>
                                <option>Select created date</option>
                                <option>Today</option>
                                <option>Yesterday</option>
                            </select>
                            <div style={{ marginLeft: '-1.5rem', pointerEvents: 'none' }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #eaeaea', padding: '0 0.5rem', borderRadius: '6px', fontSize: '0.9rem', color: '#666', backgroundColor: '#fff', cursor: 'pointer' }}>
                            <select style={{ border: 'none', outline: 'none', background: 'transparent', padding: '0.5rem', color: '#555', cursor: 'pointer', appearance: 'none', paddingRight: '2rem' }}>
                                <option>Status: All</option>
                                <option>Pending</option>
                                <option>Processing</option>
                            </select>
                            <div style={{ marginLeft: '-1.5rem', pointerEvents: 'none' }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ overflowX: 'auto', width: '100%' }}>
                    <table className="table">
                        <thead>
                            <tr>
                                <th style={{ width: '40px' }}><input type="checkbox" style={{ accentColor: '#333' }} /></th>
                                <th>Order No</th>
                                <th>Order Date</th>
                                <th>Customer</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.map((order, idx) => (
                                <tr key={idx}>
                                    <td><input type="checkbox" style={{ accentColor: '#333' }} /></td>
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
                            {filteredOrders.length === 0 && (
                                <tr>
                                    <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>No orders found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', fontSize: '0.85rem', color: '#666' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        Rows per page
                        <select style={{ border: '1px solid #eaeaea', borderRadius: '4px', padding: '0.2rem', outline: 'none' }}>
                            <option>10</option>
                            <option>20</option>
                        </select>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span>Page 1 of 3</span>
                        <div style={{ display: 'flex', gap: '0.25rem' }}>
                            <button style={{ border: '1px solid #eaeaea', background: '#fff', borderRadius: '4px', padding: '0.2rem 0.4rem', cursor: 'pointer' }}>&laquo;</button>
                            <button style={{ border: '1px solid #eaeaea', background: '#fff', borderRadius: '4px', padding: '0.2rem 0.4rem', cursor: 'pointer' }}>&lsaquo;</button>
                            <button style={{ border: '1px solid #eaeaea', background: '#fff', borderRadius: '4px', padding: '0.2rem 0.4rem', cursor: 'pointer' }}>&rsaquo;</button>
                            <button style={{ border: '1px solid #eaeaea', background: '#fff', borderRadius: '4px', padding: '0.2rem 0.4rem', cursor: 'pointer' }}>&raquo;</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default OrderGenerateList;
