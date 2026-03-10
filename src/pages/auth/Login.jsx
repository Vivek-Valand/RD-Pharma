import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Cross, ArrowRight, Activity } from 'lucide-react';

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
            <div className="auth-form-wrapper" style={{ alignItems: 'flex-start', paddingTop: '3rem' }}>
                <div className="auth-card">
                    <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '1rem' }}>
                            <div style={{ width: '12px', height: '24px', backgroundColor: '#333', borderRadius: '4px', transform: 'skewX(-20deg)' }}></div>
                            <div style={{ width: '12px', height: '24px', backgroundColor: '#333', borderRadius: '4px', transform: 'skewX(-20deg)' }}></div>
                            <div style={{ width: '10px', height: '10px', backgroundColor: '#999', borderRadius: '50%', alignSelf: 'flex-end', marginLeft: '2px' }}></div>
                        </div>
                        <h2 className="auth-title">Welcome Back!</h2>
                        <h3 className="auth-subtitle">Sign in with your credentials.</h3>
                    </div>

                    <form onSubmit={handleLogin}>
                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label style={{ fontWeight: '600', marginBottom: '0.5rem', display: 'block', color: '#555', fontSize: '0.95rem' }}>Email</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="admin@admin.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                style={{ border: '1px solid #ddd' }}
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '1.5rem', position: 'relative' }}>
                            <label style={{ fontWeight: '600', marginBottom: '0.5rem', display: 'block', color: '#555', fontSize: '0.95rem' }}>Password</label>
                            <input
                                type="password"
                                className="form-control"
                                placeholder="•••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                style={{ border: '1px solid #ddd' }}
                            />
                            <div style={{ position: 'absolute', right: '1rem', top: '2.5rem', cursor: 'pointer' }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem', marginBottom: 0, color: '#555' }}>
                                <div style={{ width: '18px', height: '18px', backgroundColor: '#000', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                </div>
                                Remember Me
                            </label>
                            <Link to="/forgot-password" style={{ fontSize: '0.9rem', color: '#555', textDecoration: 'underline', fontWeight: '500' }}>Forgot Password?</Link>
                        </div>

                        <button type="submit" className="btn-primary w-full" style={{ padding: '0.875rem', fontSize: '1.05rem', borderRadius: '6px', backgroundColor: '#000', color: '#fff', fontWeight: '600', marginBottom: '1.5rem' }}>
                            Sign In
                        </button>

                        <div style={{ textAlign: 'center', fontSize: '0.95rem', color: '#555' }}>
                            Don't have an account? <Link to="/register" style={{ color: '#000', textDecoration: 'underline', fontWeight: '600' }}>Sign Up</Link>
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

export default Login;
