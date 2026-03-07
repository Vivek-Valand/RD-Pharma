import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Cross } from 'lucide-react';

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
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
                        <h1 style={{ color: 'white', fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', lineHeight: 1.2 }}>
                            Premium Healthcare <br /> Solutions for Everyone.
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
                        <h2 style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '0.5rem' }}>Sign In</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Welcome back to your dashboard</p>
                    </div>

                    <form onSubmit={handleLogin}>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <label style={{ marginBottom: 0 }}>Password</label>
                                <Link to="/forgot-password" style={{ fontSize: '0.875rem', color: 'var(--primary-dark)', textDecoration: 'none', fontWeight: '500' }}>Forgot Password?</Link>
                            </div>
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="btn-primary w-full" style={{ marginTop: '1rem' }}>
                            Sign in
                        </button>
                    </form>

                    <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        Not a Member yet? <Link to="/register" style={{ color: 'var(--primary-dark)', textDecoration: 'none', fontWeight: '500' }}>Sign up</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
