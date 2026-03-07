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
    const [sidebarOpen, setSidebarOpen] = useState(false);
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
            {/* Sidebar */}
            <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <div className="sidebar-logo">
                        <UserCircle size={28} color="var(--primary)" />
                        <span>RD Pharma</span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                            onClick={() => {
                                // Only close sidebar on mobile when navigating
                                if (window.innerWidth <= 1024) setSidebarOpen(false)
                            }}
                        >
                            <item.icon size={20} style={{ minWidth: '20px' }} />
                            <span style={{ whiteSpace: 'nowrap' }}>{item.name}</span>
                        </NavLink>
                    ))}

                    <button
                        className="nav-item"
                        style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                        onClick={handleLogout}
                    >
                        <LogOut size={20} color="var(--danger)" style={{ minWidth: '20px' }} />
                        <span style={{ color: 'var(--danger)', whiteSpace: 'nowrap' }}>Logout</span>
                    </button>
                </nav>
            </aside>

            {/* Main Content Area */}
            <main className="main-content">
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
                        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontWeight: '600', fontSize: '0.875rem' }}>Dr. Smith</span>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Pharmist</span>
                        </div>
                        <div className="user-avatar">
                            S
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <Outlet />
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
