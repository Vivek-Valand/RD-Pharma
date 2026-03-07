import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Cross } from 'lucide-react';

function ForgotPassword() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Password reset link sent to ' + email);
        navigate('/');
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
                            Security is our <br /> Top Priority.
                        </h1>
                        <p style={{ fontSize: '1.125rem', opacity: 0.8, maxWidth: '400px' }}>
                            Seamlessly regain access to your systems using secure, fast, and reliable recovery options.
                        </p>
                    </div>
                </div>
            </div>
            <div className="auth-form-wrapper">
                <div className="auth-card">
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '0.5rem' }}>Forgot Password</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Enter your email to reset your password.</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="btn-primary w-full" style={{ marginTop: '1rem' }}>
                            Reset Password
                        </button>
                    </form>

                    <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        Remember your password? <Link to="/" style={{ color: 'var(--primary-dark)', textDecoration: 'none', fontWeight: '500' }}>Sign In</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;
