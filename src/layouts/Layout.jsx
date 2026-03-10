import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    ShoppingCart,
    Truck,
    UserCircle,
    LogOut,
    Menu,
    Bell,
    Search
} from 'lucide-react';

function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 1024 ? true : false);
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/');
    };

    const menuItems = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Customer Management', path: '/admin/customer-management', icon: Users },
        { name: 'Order Generate', path: '/admin/order-generate', icon: ShoppingCart },
        { name: 'Order Delivery', path: '/admin/order-delivery', icon: Truck },
        { name: 'Pharmist Profile', path: '/admin/pharmist-profile', icon: UserCircle },
    ];

    return (
        <div className="app-layout">
            <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`} style={window.innerWidth > 1024 ? { transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)', visibility: sidebarOpen ? 'visible' : 'hidden' } : {}}>
                <div className="sidebar-header" style={{ borderBottom: 'none' }}>
                    <div className="sidebar-logo">
                        <div style={{ display: 'flex', gap: '3px' }}>
                            <div style={{ width: '8px', height: '16px', backgroundColor: '#333', borderRadius: '4px', transform: 'skewX(-20deg)' }}></div>
                            <div style={{ width: '8px', height: '16px', backgroundColor: '#333', borderRadius: '4px', transform: 'skewX(-20deg)' }}></div>
                            <div style={{ width: '6px', height: '6px', backgroundColor: '#999', borderRadius: '50%', alignSelf: 'flex-end', marginLeft: '1px' }}></div>
                        </div>
                        <span style={{ fontSize: '1.25rem', fontWeight: '800', color: '#111827', letterSpacing: '-0.025em' }}>RD Pharma</span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    <div className="nav-category">Overview</div>
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                            onClick={() => {
                                if (window.innerWidth <= 1024) setSidebarOpen(false)
                            }}
                        >
                            <item.icon size={18} />
                            <span style={{ flex: 1 }}>{item.name}</span>
                        </NavLink>
                    ))}

                    <div style={{ marginTop: '3rem', borderTop: '1px solid #eaeaea', paddingTop: '1rem' }}>
                        <button
                            className="nav-item"
                            style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                            onClick={handleLogout}
                        >
                            <LogOut size={18} color="var(--danger)" />
                            <span style={{ color: 'var(--danger)' }}>Logout</span>
                        </button>
                    </div>
                </nav>
            </aside>

            {/* Main Content Area */}
            <main className="main-content" style={window.innerWidth > 1024 ? { marginLeft: sidebarOpen ? 'var(--sidebar-width)' : '0' } : {}}>
                {/* Top Navbar */}
                <header className="top-navbar">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button
                            className="btn-secondary md-hidden"
                            style={{ padding: '0.5rem', display: 'flex', border: 'none', background: 'transparent' }}
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                        >
                            <Menu size={24} color="var(--text-muted)" />
                        </button>
                        <div className="search-box hide-on-mobile" style={{ display: 'none' }}>
                            <Search size={18} color="var(--text-muted)" />
                            <input type="text" placeholder="Search..." />
                        </div>
                    </div>

                    <div className="user-profile">
                        <button className="btn-secondary" style={{ padding: '0.5rem', border: 'none', background: 'transparent', position: 'relative' }}>
                            <Bell size={24} color="var(--text-muted)" />
                            <span style={{ position: 'absolute', top: '8px', right: '8px', width: '8px', height: '8px', background: 'var(--danger)', borderRadius: '50%' }}></span>
                        </button>
                        <div className="user-info" style={{ textAlign: 'right' }}>
                            <span style={{ fontWeight: '600', fontSize: '0.875rem' }}>Dr. Smith</span>
                            <span className="user-role" style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Pharmist</span>
                        </div>
                        <div className="user-avatar">
                            S
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ flex: 1 }}>
                        <Outlet />
                    </div>
                    <footer style={{ textAlign: 'center', padding: '1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        Design & develop by Shreepati Systems
                    </footer>
                </div>
            </main>

            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    className="modal-overlay md-hidden"
                    style={{ zIndex: 5, background: 'rgba(0,0,0,0.2)' }}
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
}

export default Layout;
