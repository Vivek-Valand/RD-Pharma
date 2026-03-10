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
            <div className="auth-form-wrapper" style={{ alignItems: 'flex-start', paddingTop: '3rem' }}>
                <div className="auth-card">
                    <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '1rem' }}>
                            <div style={{ width: '12px', height: '24px', backgroundColor: '#333', borderRadius: '4px', transform: 'skewX(-20deg)' }}></div>
                            <div style={{ width: '12px', height: '24px', backgroundColor: '#333', borderRadius: '4px', transform: 'skewX(-20deg)' }}></div>
                            <div style={{ width: '10px', height: '10px', backgroundColor: '#999', borderRadius: '50%', alignSelf: 'flex-end', marginLeft: '2px' }}></div>
                        </div>
                        <h2 className="auth-title">Forgot Password?</h2>
                        <h3 className="auth-subtitle">We'll email you instructions.</h3>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label style={{ fontWeight: '600', marginBottom: '0.5rem', display: 'block', color: '#555', fontSize: '0.95rem' }}>Email Address</label>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                style={{ border: '1px solid #ddd' }}
                            />
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <span style={{ fontSize: '0.9rem', color: '#555' }}>
                                Remember your password? <Link to="/" style={{ color: '#000', textDecoration: 'underline', fontWeight: '600' }}>Sign In</Link>
                            </span>
                        </div>

                        <button type="submit" className="btn-primary" style={{ backgroundColor: '#000', color: '#fff', fontWeight: '600' }}>
                            Send Reset Link
                        </button>
                    </form>
                </div>
            </div>
            <footer className="auth-footer" style={{ borderTop: 'none', backgroundColor: '#fff' }}>
                Design & develop by Shreepati Systems
            </footer>
        </div>
    );
}

export default ForgotPassword;
