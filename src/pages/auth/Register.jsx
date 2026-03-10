import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Cross } from 'lucide-react';

function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleRegister = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match");
            return;
        }
        // Simulate successful registration
        navigate('/admin/dashboard');
    };

    return (
        <div className="auth-container">
            <div className="auth-form-wrapper" style={{ alignItems: 'flex-start', paddingTop: '3rem' }}>
                <div className="auth-card">
                    <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '1rem' }}>
                            <div style={{ width: '12px', height: '24px', backgroundColor: '#333', borderRadius: '4px', transform: 'skewX(-20deg)' }}></div>
                            <div style={{ width: '12px', height: '24px', backgroundColor: '#333', borderRadius: '4px', transform: 'skewX(-20deg)' }}></div>
                            <div style={{ width: '10px', height: '10px', backgroundColor: '#999', borderRadius: '50%', alignSelf: 'flex-end', marginLeft: '2px' }}></div>
                        </div>
                        <h2 className="auth-title">Join Us!</h2>
                        <h3 className="auth-subtitle">Create a new account.</h3>
                    </div>

                    <form onSubmit={handleRegister}>
                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label style={{ fontWeight: '600', marginBottom: '0.5rem', display: 'block', color: '#555', fontSize: '0.95rem' }}>Name</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                                style={{ border: '1px solid #ddd' }}
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label style={{ fontWeight: '600', marginBottom: '0.5rem', display: 'block', color: '#555', fontSize: '0.95rem' }}>Email</label>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                                style={{ border: '1px solid #ddd' }}
                            />
                        </div>

                        <div className="grid-2-mobile" style={{ marginBottom: '1.5rem' }}>
                            <div className="form-group">
                                <label style={{ fontWeight: '600', marginBottom: '0.5rem', display: 'block', color: '#555', fontSize: '0.95rem' }}>Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="•••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                    style={{ border: '1px solid #ddd' }}
                                />
                            </div>

                            <div className="form-group">
                                <label style={{ fontWeight: '600', marginBottom: '0.5rem', display: 'block', color: '#555', fontSize: '0.95rem' }}>Confirm</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="•••••"
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    required
                                    style={{ border: '1px solid #ddd' }}
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn-primary" style={{ backgroundColor: '#000', color: '#fff', fontWeight: '600', marginBottom: '1.5rem' }}>
                            Register
                        </button>

                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.9rem', color: '#555' }}>
                                Already have an account? <Link to="/" style={{ color: '#000', textDecoration: 'underline', fontWeight: '600' }}>Sign In</Link>
                            </span>
                        </div>
                    </form>
                </div>
            </div>
            <footer className="auth-footer" style={{ borderTop: 'none', backgroundColor: '#fff' }}>
                Design & develop by Shreepati Systems
            </footer>
        </div>
    );
}

export default Register;
