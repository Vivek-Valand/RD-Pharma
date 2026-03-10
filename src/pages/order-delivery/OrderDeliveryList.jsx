import React, { useState } from 'react';
import { Plus, Search, ArrowUpDown, Edit, Package, Timer, CheckCircle, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function OrderDeliveryList() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOrder, setSortOrder] = useState('asc');

    // Dummy data
    const [deliveries] = useState([
        { id: 'DEL-001', orderNo: 'ORD-001', customer: 'John Doe', driver: 'Driver A', status: 'In Transit' },
        { id: 'DEL-002', orderNo: 'ORD-002', customer: 'Jane Smith', driver: 'Driver B', status: 'Delivered' },
        { id: 'DEL-003', orderNo: 'ORD-003', customer: 'Alice Williams', driver: 'Driver A', status: 'Pending' },
    ]);

    const processedDeliveries = [...deliveries]
        .filter(d =>
            d.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            d.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
            d.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
            d.driver.toLowerCase().includes(searchTerm.toLowerCase()) ||
            d.status.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .sort((a, b) => {
            return sortOrder === 'asc' ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id);
        });

    const toggleSort = () => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');

    const cards = [
        { title: 'Total Count Order', value: '1,245', icon: Package, color: '#3a7bd5' },
        { title: 'Running Order', value: '184', icon: Truck, color: '#f59e0b' },
        { title: 'Avg Delay Time', value: '14 mins', icon: Timer, color: '#ef4444' },
        { title: 'Delivered Order', value: '942', icon: CheckCircle, color: '#10b981' },
    ];

    return (
        <div className="page-content">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Order Delivery</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Manage delivery assignments and status</p>
                </div>

                <button className="btn-primary" onClick={() => navigate('/admin/order-delivery/add')} style={{ width: 'auto' }}>
                    <Plus size={20} />
                    Add Delivery
                </button>
            </div>

            <div className="metric-cards" style={{ marginBottom: '2rem' }}>
                {cards.map((card, idx) => (
                    <div key={idx} style={{ padding: '1.25rem', borderRadius: '8px', border: '1px solid #eaeaea', backgroundColor: '#fafafa' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ width: '40px', height: '40px', backgroundColor: '#fff', border: '1px solid #eaeaea', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: card.color }}>
                                <card.icon size={20} />
                            </div>
                            <div>
                                <div style={{ fontSize: '0.85rem', color: '#555', fontWeight: '500', marginBottom: '0.25rem' }}>{card.title}</div>
                                <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>{card.value}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="table-wrapper">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid #eaeaea', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', flex: 1, width: '100%', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #eaeaea', padding: '0.4rem 0.75rem', borderRadius: '6px', fontSize: '0.9rem', width: '250px' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.5rem' }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            <input type="text" placeholder="Search deliveries..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ border: 'none', outline: 'none', width: '100%', color: '#333' }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #eaeaea', padding: '0.4rem 0.75rem', borderRadius: '6px', fontSize: '0.9rem', color: '#666', backgroundColor: '#fff', cursor: 'pointer' }} onClick={toggleSort}>
                            <ArrowUpDown size={14} style={{ marginRight: '0.5rem' }} />
                            <span style={{ marginRight: '1rem' }}>Sort {sortOrder === 'asc' ? '(Asc)' : '(Desc)'}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #eaeaea', padding: '0 0.5rem', borderRadius: '6px', fontSize: '0.9rem', color: '#666', backgroundColor: '#fff', cursor: 'pointer' }}>
                            <select style={{ border: 'none', outline: 'none', background: 'transparent', padding: '0.5rem', color: '#555', cursor: 'pointer', appearance: 'none', paddingRight: '2rem' }}>
                                <option>Select status</option>
                                <option>Pending</option>
                                <option>In Transit</option>
                                <option>Delivered</option>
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
                                <th>Delivery ID</th>
                                <th>Order No</th>
                                <th>Customer</th>
                                <th>Driver</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {processedDeliveries.map((delivery, idx) => (
                                <tr key={idx}>
                                    <td><input type="checkbox" style={{ accentColor: '#333' }} /></td>
                                    <td style={{ fontWeight: '500' }}>{delivery.id}</td>
                                    <td>{delivery.orderNo}</td>
                                    <td>{delivery.customer}</td>
                                    <td>{delivery.driver}</td>
                                    <td>
                                        <span className={`badge ${delivery.status === 'Delivered' ? 'badge-success' : 'badge-danger'}`}>
                                            {delivery.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button className="btn-secondary" style={{ padding: '0.25rem', border: 'none' }}><Edit size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {processedDeliveries.length === 0 && (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No deliveries found</td>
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

export default OrderDeliveryList;
