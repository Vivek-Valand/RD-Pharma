import React, { useState } from 'react';
import { Plus, Search, ArrowUpDown, Edit, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function CustomerList() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    // Dummy data
    const [customers] = useState([
        { id: 'C001', name: 'John Doe', active: true, email: 'john@example.com', phone: '+1 234 567 8900' },
        { id: 'C002', name: 'Jane Smith', active: false, email: 'jane@example.com', phone: '+1 987 654 3210' },
        { id: 'C003', name: 'Bob Johnson', active: true, email: 'bob@example.com', phone: '+1 555 123 4567' },
        { id: 'C004', name: 'Alice Williams', active: true, email: 'alice@example.com', phone: '+1 444 987 6543' },
    ]);

    const filteredCustomers = customers.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="page-content">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Customer Management</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Manage your pharmacy customers</p>
                </div>

                <button className="btn-primary" onClick={() => navigate('/admin/customer-management/add')} style={{ width: 'auto' }}>
                    <Plus size={20} />
                    Add Customer
                </button>
            </div>

            <div className="table-wrapper">
                <div className="table-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                    <div className="search-box glass">
                        <Search size={18} color="var(--text-muted)" />
                        <input
                            type="text"
                            placeholder="Search customers..."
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
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone Number</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCustomers.length > 0 ? (
                                filteredCustomers.map((customer, idx) => (
                                    <tr key={idx}>
                                        <td style={{ fontWeight: '500' }}>{customer.id}</td>
                                        <td>{customer.name}</td>
                                        <td>{customer.email}</td>
                                        <td>{customer.phone}</td>
                                        <td>
                                            <span className={`badge ${customer.active ? 'badge-success' : 'badge-danger'}`}>
                                                {customer.active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button className="btn-secondary" style={{ padding: '0.25rem', border: 'none' }}><Edit size={16} /></button>
                                                <button className="btn-secondary" style={{ padding: '0.25rem', border: 'none', color: 'var(--danger)' }}><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No customers found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default CustomerList;
