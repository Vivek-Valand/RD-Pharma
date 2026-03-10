import React, { useState } from 'react';
import { Users, DollarSign, Package, Activity } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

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
    const [shipmentSearchTerm, setShipmentSearchTerm] = React.useState('');

    React.useEffect(() => {
        // Force Leaflet map resize to fix loading issues on mobile
        setTimeout(() => {
            window.dispatchEvent(new Event('resize'));
        }, 300);
    }, []);
    const cards = [
        { title: 'Total Customers', value: '1,245', diff: '+4.40%', text: 'Increased last month', color: '#3a7bd5', icon: Users, isIncrease: true },
        { title: 'Revenue', value: '$45,231', diff: '+32.40%', text: 'Increased last month', color: '#10b981', icon: DollarSign, isIncrease: true },
        { title: 'Total Orders', value: '842', diff: '+12.40%', text: 'Increased last month', color: '#f59e0b', icon: Package, isIncrease: true },
        { title: 'Active Pharmists', value: '23', diff: '-5.40%', text: 'Decreased last month', color: '#ef4444', icon: Activity, isIncrease: false },
    ];

    return (
        <div className="page-content" style={{ padding: '2rem', backgroundColor: '#fafafa', color: '#000' }}>
            {/* General Overview Section wrapped tightly */}
            <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #eaeaea', padding: '1.5rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '700', margin: 0 }}>General Overview</h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid #eaeaea', padding: '0 0.5rem', borderRadius: '6px', fontSize: '0.9rem', color: '#555', backgroundColor: '#fff' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                        <select style={{ border: 'none', outline: 'none', background: 'transparent', padding: '0.5rem', color: '#555', cursor: 'pointer', appearance: 'none', paddingRight: '2rem' }}>
                            <option>Today</option>
                            <option>Yesterday</option>
                            <option>Last 7 Days</option>
                            <option>This Month</option>
                        </select>
                        <div style={{ marginLeft: '-1.5rem', pointerEvents: 'none' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                        </div>
                    </div>
                </div>

                {/* Metrics Row */}
                <div className="dashboard-metrics-grid">
                    {cards.map((card, idx) => (
                        <div key={idx} style={{ padding: '1.25rem', borderRadius: '8px', border: '1px solid #eaeaea', backgroundColor: '#fafafa' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                <div style={{ width: '40px', height: '40px', backgroundColor: '#fff', border: '1px solid #eaeaea', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: card.color }}>
                                    <card.icon size={20} />
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.85rem', color: '#555', fontWeight: '500', marginBottom: '0.25rem' }}>{card.title}</div>
                                    <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>{card.value}</div>
                                </div>
                            </div>
                            <div style={{ fontSize: '0.8rem', color: '#666', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={card.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: card.isIncrease ? 'none' : 'rotate(180deg)' }}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
                                <span style={{ color: card.color, fontWeight: '600' }}>{card.diff}</span> {card.text}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="dashboard-main-grid">

                {/* Fleet Status */}
                <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #eaeaea', padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '2rem' }}>Fleet Status</h3>
                    <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', marginBottom: '2rem' }}>
                        {/* Custom SVG Pie Chart */}
                        <svg width="180" height="180" viewBox="-4 -4 44 44">
                            <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#E5E7EB" strokeWidth="6" />
                            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 15.9155 15.9155" fill="none" stroke="#3B82F6" strokeWidth="6" strokeDasharray="25, 100" strokeLinecap="round" />
                            <path d="M33.9155 18 a 15.9155 15.9155 0 0 1 -15.9155 15.9155" fill="none" stroke="#10B981" strokeWidth="6" strokeDasharray="35, 100" strokeDashoffset="-25" strokeLinecap="round" />
                            <path d="M18 33.9155 a 15.9155 15.9155 0 0 1 -15.9155 -15.9155 a 15.9155 15.9155 0 0 1 15.9155 -15.9155" fill="none" stroke="#F59E0B" strokeWidth="6" strokeDasharray="40, 100" strokeDashoffset="-60" strokeLinecap="round" />
                        </svg>
                        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                            <div style={{ fontSize: '0.8rem', color: '#666' }}>Fleet<br />Efficacy</div>
                        </div>
                    </div>

                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, marginBottom: '2rem' }}>
                        <li style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#333' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#3B82F6' }}></div> Available:</span>
                            <span style={{ fontWeight: '600' }}>20</span>
                        </li>
                        <li style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#333' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#F59E0B' }}></div> In Maintenance:</span>
                            <span style={{ fontWeight: '600' }}>18</span>
                        </li>
                        <li style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#333' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B981' }}></div> On the Move:</span>
                            <span style={{ fontWeight: '600' }}>35</span>
                        </li>
                        <li style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px dashed #eaeaea', fontSize: '0.9rem' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#D1D5DB' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#EF4444' }}></div> Total Fleet:</span>
                            <span style={{ fontWeight: '700' }}>73</span>
                        </li>
                    </ul>

                    <div className="grid-2-mobile" style={{ borderTop: '1px solid #eaeaea', paddingTop: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ backgroundColor: '#f3f4f6', padding: '0.5rem', borderRadius: '8px' }}>⏳</div>
                            <div>
                                <div style={{ fontSize: '0.9rem', fontWeight: '700' }}>25 mins</div>
                                <div style={{ fontSize: '0.75rem', color: '#666' }}>Avg. Loading Time</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ backgroundColor: '#f3f4f6', padding: '0.5rem', borderRadius: '8px' }}>⚖️</div>
                            <div>
                                <div style={{ fontSize: '0.9rem', fontWeight: '700' }}>13 tons</div>
                                <div style={{ fontSize: '0.75rem', color: '#666' }}>Avg. Loading Weight</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Avg Delivery Time Chart */}
                <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #eaeaea', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1rem' }}>Avg Delivery Time</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.8rem', color: '#666', marginBottom: '2rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981' }}></div> On Time Delivery</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#EF4444' }}></div> Late Delivery</span>
                    </div>

                    <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', position: 'relative', marginTop: 'auto', minHeight: '300px' }}>
                        {/* Background lines */}
                        <div style={{ position: 'absolute', top: '0', left: 0, right: 0, bottom: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', zIndex: 0 }}>
                            {[60, 45, 30, 15, 0].map(val => (
                                <div key={val} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#aaa', fontSize: '0.75rem' }}>
                                    <span style={{ width: '20px', textAlign: 'right' }}>{val}</span>
                                    <div style={{ flex: 1, height: '1px', backgroundColor: '#f3f4f6' }}></div>
                                </div>
                            ))}
                        </div>

                        {/* Custom DIV Bar Chart */}
                        <div style={{ position: 'absolute', top: 0, left: '35px', right: 0, bottom: '2rem', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', zIndex: 1 }}>
                            {[10, 40, 45, 30, 25, 25, 50].map((val, i) => (
                                <div key={i} style={{ width: '24px', height: `${(val / 60) * 100}%`, backgroundColor: '#10B981', borderTopLeftRadius: '4px', borderTopRightRadius: '4px' }}></div>
                            ))}
                        </div>

                        {/* Step Line (overlay on chart) */}
                        <svg viewBox="0 0 100 100" style={{ position: 'absolute', top: 0, left: '35px', width: 'calc(100% - 35px)', height: 'calc(100% - 2rem)', zIndex: 2, overflow: 'visible' }} preserveAspectRatio="none">
                            <polyline points="7,75 7,75 21,75 21,33 36,33 36,50 50,50 50,58 64,58 64,25 79,25 79,75 93,75" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                        </svg>

                        {/* X Axis labels */}
                        <div style={{ position: 'absolute', bottom: 0, left: '35px', right: 0, display: 'flex', justifyContent: 'space-around', color: '#666', fontSize: '0.8rem' }}>
                            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                        </div>
                    </div>
                </div>

                {/* Top Countries Map */}
                <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #eaeaea', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: '700', margin: 0 }}>Top Countries</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid #eaeaea', padding: '0.25rem 0.5rem', borderRadius: '6px', fontSize: '0.8rem', color: '#555', cursor: 'pointer' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                            Mar, 2026
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                        </div>
                    </div>

                    <div className="map-container-wrapper" style={{ flex: 1, backgroundColor: '#f0f4f8', borderRadius: '4px', overflow: 'hidden', minHeight: '200px' }}>
                        <MapContainer center={[23.0225, 72.5714]} zoom={11} style={{ height: '100%', width: '100%', zIndex: 0 }} zoomControl={false} scrollWheelZoom={false}>
                            <TileLayer
                                url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png"
                            />
                            {/* Ahmedabad Locations */}
                            <Marker position={[23.0381, 72.5290]} opacity={0.8}><Popup>Vastrapur</Popup></Marker>
                            <Marker position={[23.0118, 72.5020]} opacity={0.6}><Popup>SG Highway</Popup></Marker>
                            <Marker position={[22.9961, 72.6042]} opacity={0.8}><Popup>Maninagar</Popup></Marker>
                            <Marker position={[23.0368, 72.5496]} opacity={0.9}><Popup>Navrangpura</Popup></Marker>
                            <Marker position={[23.0292, 72.4636]} opacity={0.5}><Popup>Bopal</Popup></Marker>
                        </MapContainer>
                    </div>

                    <div style={{ marginTop: '1.5rem', borderTop: '1px dashed #eaeaea', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', fontSize: '0.8rem', color: '#555' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#0284c7' }}></div> United States <b>40%</b></span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#38bdf8' }}></div> Canada <b>20%</b></span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#7dd3fc' }}></div> India <b>15%</b></span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#bae6fd' }}></div> China <b>5%</b></span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#9ca3af' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#d1d5db' }}></div> United Kingdom <b>5%</b></span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#9ca3af' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#d1d5db' }}></div> France <b>5%</b></span>
                    </div>
                </div>
            </div>

            {/* Datatable: Recent Shipments */}
            <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #eaeaea', padding: '1.5rem', marginBottom: '1.5rem' }}>
                <div style={{ marginBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700', margin: '0 0 0.25rem 0' }}>Recent Shipments</h3>
                    <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>Summary of recent shipments of March 2026</p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', flex: 1, width: '100%', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #eaeaea', padding: '0.4rem 0.75rem', borderRadius: '6px', fontSize: '0.9rem', width: '250px' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.5rem' }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            <input type="text" placeholder="Search by recipient name..." value={shipmentSearchTerm} onChange={(e) => setShipmentSearchTerm(e.target.value)} style={{ border: 'none', outline: 'none', width: '100%', color: '#333' }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #eaeaea', padding: '0 0.5rem', borderRadius: '6px', fontSize: '0.9rem', color: '#666', backgroundColor: '#fff', cursor: 'pointer' }}>
                            <select style={{ border: 'none', outline: 'none', background: 'transparent', padding: '0.5rem', color: '#555', cursor: 'pointer', appearance: 'none', paddingRight: '2rem' }}>
                                <option>Select created date</option>
                                <option>Today</option>
                                <option>Yesterday</option>
                            </select>
                            <div style={{ marginLeft: '-1.5rem', pointerEvents: 'none' }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #eaeaea', padding: '0 0.5rem', borderRadius: '6px', fontSize: '0.9rem', color: '#666', backgroundColor: '#fff', cursor: 'pointer' }}>
                            <select style={{ border: 'none', outline: 'none', background: 'transparent', padding: '0.5rem', color: '#555', cursor: 'pointer', appearance: 'none', paddingRight: '2rem' }}>
                                <option>Select type</option>
                                <option>Delivery</option>
                                <option>Pick Up</option>
                            </select>
                            <div style={{ marginLeft: '-1.5rem', pointerEvents: 'none' }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '900px' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f9fafb', color: '#6b7280', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' }}>
                                <th style={{ padding: '1rem', borderBottom: '1px solid #eaeaea', width: '40px' }}><input type="checkbox" style={{ accentColor: '#333' }} /></th>
                                <th style={{ padding: '1rem', borderBottom: '1px solid #eaeaea' }}>Tracking Number</th>
                                <th style={{ padding: '1rem', borderBottom: '1px solid #eaeaea' }}>Recipient</th>
                                <th style={{ padding: '1rem', borderBottom: '1px solid #eaeaea' }}>Destination</th>
                                <th style={{ padding: '1rem', borderBottom: '1px solid #eaeaea' }}>Date</th>
                                <th style={{ padding: '1rem', borderBottom: '1px solid #eaeaea' }}>Total Cost</th>
                                <th style={{ padding: '1rem', borderBottom: '1px solid #eaeaea' }}>Payment Method</th>
                                <th style={{ padding: '1rem', borderBottom: '1px solid #eaeaea' }}>Status</th>
                                <th style={{ padding: '1rem', borderBottom: '1px solid #eaeaea' }}>Invoice Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { track: '2836142156719869', rec: 'Guillermo McLaughlin', dest: '384 Coby Light', date: 'November 19, 2018', time: '1:56 PM', cost: '$740.00', pay: 'COD', status: 'Approved', statusColor: '#10B981', inv: 'Pending', invColor: '#F59E0B' },
                                { track: '9101855999470240', rec: 'Orville Kub', dest: '97562 Jacobs Pines', date: 'November 1, 2018', time: '6:56 AM', cost: '$567.00', pay: 'Paypal', status: 'Out For Delivery', statusColor: '#3B82F6', inv: 'Overdue', invColor: '#EF4444' },
                                { track: '5730109791363725', rec: 'Melanie Lehner', dest: '3049 Fanny Street', date: 'April 3, 2019', time: '7:24 AM', cost: '$260.00', pay: 'Paypal', status: 'Approved', statusColor: '#10B981', inv: 'Paid', invColor: '#10B981' },
                                { track: '9020589695119416', rec: 'Diane Feest', dest: '68446 McDermott Run', date: 'June 24, 2019', time: '6:08 PM', cost: '$759.00', pay: 'COD', status: 'Approved', statusColor: '#10B981', inv: 'Paid', invColor: '#10B981' },
                                { track: '4354944726670868', rec: 'Nellie Shields', dest: '8291 McLaughlin Groves', date: 'February 11, 2018', time: '8:16 PM', cost: '$646.00', pay: 'Credit Card', status: 'Delivery Failed', statusColor: '#EF4444', inv: 'Pending', invColor: '#F59E0B' },
                            ]
                                .filter(row => row.rec.toLowerCase().includes(shipmentSearchTerm.toLowerCase()))
                                .map((row, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid #eaeaea', fontSize: '0.85rem', color: '#333' }}>
                                        <td style={{ padding: '1rem' }}><input type="checkbox" style={{ accentColor: '#333' }} /></td>
                                        <td style={{ padding: '1rem', color: '#666' }}>{row.track}</td>
                                        <td style={{ padding: '1rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem' }}>{row.rec[0]}</div>
                                            {row.rec}
                                        </td>
                                        <td style={{ padding: '1rem', color: '#666' }}>{row.dest}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <div style={{ color: '#333', fontWeight: '500' }}>{row.date}</div>
                                            <div style={{ color: '#888', fontSize: '0.75rem' }}>{row.time}</div>
                                        </td>
                                        <td style={{ padding: '1rem', fontWeight: '600' }}>{row.cost}</td>
                                        <td style={{ padding: '1rem', color: '#666' }}>{row.pay}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{ border: `1px solid ${row.statusColor}`, color: row.statusColor, padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '600', whiteSpace: 'nowrap' }}>
                                                {row.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#555', fontWeight: '500' }}>
                                                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: row.invColor }}></span>
                                                {row.inv}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="table-pagination" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: '#666' }}>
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

export default Dashboard;
