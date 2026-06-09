import { useEffect, useRef, useState } from 'react';

/**
 * EmergencyMap component
 * Renders a placeholder map with nearby facility markers.
 * Swap the inner render with a real Google Maps / Leaflet integration.
 */
export default function EmergencyMap({ lat = 9.03, lng = 38.74 }) {
  const mapRef = useRef(null);
  const [selected, setSelected] = useState(null);

  const facilities = [
    { id: 1, name: 'St. Paul Hospital',        type: '🏥', distance: '2.3 km', x: '35%', y: '45%', phone: '+251111234567' },
    { id: 2, name: 'Black Lion Hospital',       type: '🏥', distance: '4.1 km', x: '65%', y: '30%', phone: '+251111234568' },
    { id: 3, name: 'Addis Midwifery Clinic',    type: '🏨', distance: '1.2 km', x: '50%', y: '60%', phone: '+251911234569' },
    { id: 4, name: 'Tikur Anbessa Hospital',    type: '🏥', distance: '5.0 km', x: '20%', y: '25%', phone: '+251111239756' },
    { id: 5, name: 'Community Health Center',   type: '💊', distance: '0.8 km', x: '75%', y: '65%', phone: '+251112345678' },
  ];

  return (
    <div
      ref={mapRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '380px',
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
        border: '1px solid var(--color-border)',
        background: 'linear-gradient(135deg, #0f172a, #1e1b4b)',
      }}
      aria-label="Emergency facilities map"
    >
      {/* Grid overlay for map feel */}
      <svg width="100%" height="100%" style={{ position: 'absolute', opacity: 0.08 }}>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* "Roads" */}
      <svg width="100%" height="100%" style={{ position: 'absolute', opacity: 0.15 }}>
        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#818cf8" strokeWidth="2"/>
        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#818cf8" strokeWidth="2"/>
        <line x1="0" y1="30%" x2="100%" y2="70%" stroke="#6366f1" strokeWidth="1"/>
        <line x1="0" y1="70%" x2="100%" y2="30%" stroke="#6366f1" strokeWidth="1"/>
      </svg>

      {/* User Location Pulse */}
      <div style={{
        position: 'absolute', left: '50%', top: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 10,
      }}>
        <div style={{
          width: 20, height: 20, borderRadius: '50%',
          background: 'var(--color-primary)',
          boxShadow: '0 0 0 0 rgba(192,132,252,0.4)',
          animation: 'pulse-glow 2s infinite',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', top: '-3px', left: '-3px',
            width: 26, height: 26, borderRadius: '50%',
            border: '2px solid rgba(192,132,252,0.5)',
          }}/>
        </div>
      </div>

      {/* Facility Markers */}
      {facilities.map((f) => (
        <button
          key={f.id}
          id={`facility-marker-${f.id}`}
          onClick={() => setSelected(selected?.id === f.id ? null : f)}
          style={{
            position: 'absolute', left: f.x, top: f.y,
            transform: 'translate(-50%, -50%)',
            background: 'rgba(15,23,42,0.9)',
            border: selected?.id === f.id ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
            borderRadius: '99px',
            padding: '0.3rem 0.6rem',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '0.3rem',
            fontSize: '0.8rem', color: 'var(--color-text)',
            zIndex: 5,
            transition: 'all 0.2s',
            whiteSpace: 'nowrap',
          }}
          aria-label={`Facility: ${f.name}`}
        >
          {f.type} <span className="hide-mobile">{f.name}</span>
        </button>
      ))}

      {/* Info Popup */}
      {selected && (
        <div style={{
          position: 'absolute', bottom: '1rem', left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(15,23,42,0.95)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-sm)',
          padding: '1rem 1.5rem',
          zIndex: 20, minWidth: '240px',
          backdropFilter: 'blur(12px)',
        }}>
          <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>{selected.type} {selected.name}</div>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            📍 {selected.distance} away
          </div>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            📞 {selected.phone}
          </div>
          <a
            href={`tel:${selected.phone}`}
            className="btn btn-primary"
            style={{ marginTop: '0.75rem', fontSize: '0.8rem', padding: '0.5rem 1rem' }}
          >
            Call Now
          </a>
        </div>
      )}

      {/* Coordinates Label */}
      <div style={{
        position: 'absolute', top: '0.75rem', left: '0.75rem',
        background: 'rgba(0,0,0,0.5)', borderRadius: '4px',
        padding: '0.25rem 0.5rem', fontSize: '0.7rem',
        color: 'var(--color-text-muted)', fontFamily: 'monospace',
      }}>
        {lat.toFixed(4)}°N, {lng.toFixed(4)}°E
      </div>
    </div>
  );
}
