import React from 'react';
import { Users, DollarSign, Package, Activity } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Leaflet default icon fix for Vite
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

function Dashboard() {
    const cards = [
        { title: 'Total Customers', value: '1,245', icon: Users, color: '#3a7bd5' },
        { title: 'Revenue', value: '$45,231', icon: DollarSign, color: '#10b981' },
        { title: 'Total Orders', value: '842', icon: Package, color: '#f59e0b' },
        { title: 'Active Pharmists', value: '23', icon: Activity, color: '#ef4444' },
    ];

    return (
        <div className="page-content">
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)' }}>Dashboard Overview</h2>
                <p style={{ color: 'var(--text-muted)' }}>Welcome back! Here's what's happening today.</p>
            </div>

            <div className="metric-cards">
                {cards.map((card, idx) => (
                    <div className="card" key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div>
                            <div className="card-title">{card.title}</div>
                            <div className="card-value">{card.value}</div>
                        </div>
                        <div style={{
                            width: '48px', height: '48px',
                            borderRadius: '50%', background: `${card.color}20`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: card.color
                        }}>
                            <card.icon size={24} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Leaflet Map Integration */}
            <div style={{ marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Pharmacy Location Activity</h3>
            </div>
            <div className="map-container" style={{ padding: 0, overflow: 'hidden' }}>
                <MapContainer center={[23.0225, 72.5714]} zoom={11} style={{ height: '100%', width: '100%', zIndex: 0 }}>
                    <TileLayer
                        attribution='&copy; <a href="https://carto.com/">CartoDB</a> contributors'
                        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                    />

                    {/* 5 Location Pins in Ahmedabad */}
                    <Marker position={[23.0225, 72.5714]}>
                        <Popup>Main Pharmacy - City Centre</Popup>
                    </Marker>
                    <Marker position={[23.0338, 72.5065]}>
                        <Popup>Vastrapur Branch</Popup>
                    </Marker>
                    <Marker position={[23.0645, 72.5284]}>
                        <Popup>Naranpura Clinic</Popup>
                    </Marker>
                    <Marker position={[22.9926, 72.5855]}>
                        <Popup>Maninagar Outpost</Popup>
                    </Marker>
                    <Marker position={[23.0276, 72.5871]}>
                        <Popup>Kalupur Hub</Popup>
                    </Marker>
                </MapContainer>
            </div>
        </div>
    );
}

export default Dashboard;
