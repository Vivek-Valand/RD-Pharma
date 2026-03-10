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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid #eaeaea', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', flex: 1, width: '100%', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #eaeaea', padding: '0.4rem 0.75rem', borderRadius: '6px', fontSize: '0.9rem', width: '250px' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.5rem' }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            <input type="text" placeholder="Search customers..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ border: 'none', outline: 'none', width: '100%', color: '#333' }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #eaeaea', padding: '0 0.5rem', borderRadius: '6px', fontSize: '0.9rem', color: '#666', backgroundColor: '#fff', cursor: 'pointer' }}>
                            <select style={{ border: 'none', outline: 'none', background: 'transparent', padding: '0.5rem', color: '#555', cursor: 'pointer', appearance: 'none', paddingRight: '2rem' }}>
                                <option>Status: All</option>
                                <option>Active</option>
                                <option>Inactive</option>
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
                                        <td><input type="checkbox" style={{ accentColor: '#333' }} /></td>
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

export default CustomerList;
