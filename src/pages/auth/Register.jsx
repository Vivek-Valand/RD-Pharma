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
            <div className="auth-sidebar">
                <div className="auth-sidebar-content">
                    <div className="auth-logo">
                        <div className="auth-logo-icon">
                            <Cross size={28} color="white" />
                        </div>
                        RD Pharma
                    </div>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', lineHeight: 1.2 }}>
                            Start Managing <br /> Better Today.
                        </h1>
                        <p style={{ fontSize: '1.125rem', opacity: 0.8, maxWidth: '400px' }}>
                            Providing cutting-edge pharmacy management tools, analytics, and real-time delivery tracking securely built for modern professionals.
                        </p>
                    </div>
                </div>
            </div>

            <div className="auth-form-wrapper">
                <div className="auth-card">
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '0.5rem' }}>Sign Up</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Create your new professional account</p>
                    </div>

                    <form onSubmit={handleRegister}>
                        <div className="form-grid">
                            <div className="form-group" style={{ marginBottom: '1rem' }}>
                                <label>Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Full Name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group" style={{ marginBottom: '1rem' }}>
                                <label>Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Email Address"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-grid">
                            <div className="form-group" style={{ marginBottom: '1rem' }}>
                                <label>Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group" style={{ marginBottom: '1rem' }}>
                                <label>Confirm Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Confirm Password"
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn-primary w-full" style={{ marginTop: '1rem' }}>
                            Register
                        </button>
                    </form>

                    <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        Already have an account? <Link to="/" style={{ color: 'var(--primary-dark)', textDecoration: 'none', fontWeight: '500' }}>Sign In</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
