import React from 'react';
import { Award, Users, ShieldCheck } from 'lucide-react'; 

const ProfessionalFocus = () => {
  const memberships = [
    {
      org: "IAENG",
      fullName: "International Association of Engineers",
      date: "April 2014",
      icon: <Award size={24} color="#007bff" />
    },
    {
      org: "ISTE",
      fullName: "Indian Society for Technical Education",
      date: "2024",
      icon: <ShieldCheck size={24} color="#28a745" />
    }
  ];

  return (
    <div className="professional-container" style={{ marginTop: '3rem' }}>
      <h2 style={{ fontSize: '1.5rem', borderBottom: '2px solid #eee', paddingBottom: '0.5rem' }}>
        Professional Affiliations & Leadership
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
        
        {/* Leadership Card (The "Supervised" Data) */}
        <div className="membership-card highlight" style={cardStyle}>
          <div style={iconCircleStyle}><Users size={24} /></div>
          <h3 style={{ margin: '10px 0 5px' }}>Technical Leadership</h3>
          <p style={{ fontSize: '0.95rem', color: '#555', lineHeight: '1.4' }}>
            <strong>Supervised</strong> academic and technical cohorts, overseeing project workflows and ensuring high-quality research output.
          </p>
        </div>

        {/* Membership Mapping */}
        {memberships.map((m, index) => (
          <div key={index} className="membership-card" style={cardStyle}>
            <div style={iconCircleStyle}>{m.icon}</div>
            <h3 style={{ margin: '10px 0 5px' }}>{m.org}</h3>
            <p style={{ fontSize: '0.9rem', color: '#333', fontWeight: 'bold' }}>{m.fullName}</p>
            <span style={{ fontSize: '0.85rem', color: '#888' }}>Member Since: {m.date}</span>
          </div>
        ))}

      </div>
    </div>
  );
};

// Internal Styles
const cardStyle = {
  backgroundColor: '#fff',
  padding: '1.5rem',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
  border: '1px solid #f0f0f0',
  transition: 'transform 0.3s ease',
  cursor: 'default'
};

const iconCircleStyle = {
  width: '50px',
  height: '50px',
  borderRadius: '50%',
  backgroundColor: '#f8f9fa',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '10px'
};

export default ProfessionalFocus;