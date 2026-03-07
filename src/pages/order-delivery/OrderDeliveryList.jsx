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
                    <div className="card" key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div>
                            <div className="card-title">{card.title}</div>
                            <div className="card-value">{card.value}</div>
                        </div>
                        <div style={{
                            width: '48px', height: '48px',
                            borderRadius: '50%', background: `${card.color}20`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: card.color
                        }}>
                            <card.icon size={24} />
                        </div>
                    </div>
                ))}
            </div>

            <div className="table-wrapper">
                <div className="table-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                    <div className="search-box glass" style={{ flexGrow: 1, maxWidth: '400px' }}>
                        <Search size={18} color="var(--text-muted)" />
                        <input
                            type="text"
                            placeholder="Search deliveries..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ width: '100%' }}
                        />
                    </div>

                    <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={toggleSort}>
                        <ArrowUpDown size={18} />
                        <span className="hide-text-mobile">Sort {sortOrder === 'asc' ? '(Asc)' : '(Desc)'}</span>
                    </button>
                </div>

                <div style={{ overflowX: 'auto', width: '100%' }}>
                    <table className="table">
                        <thead>
                            <tr>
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
            </div>
        </div>
    );
}

export default OrderDeliveryList;
