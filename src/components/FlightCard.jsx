import React from 'react';
import { Phone, Upload, Check, User, Plane, Clock, UserCircle, FileText } from 'lucide-react';
import { styles } from '../styles/styles';

export const FlightCard = ({ flight, cardStyle, currentTheme, onStatusChange }) => {
  return (
    <div style={styles.card(cardStyle)}>
      <div style={styles.cardHeader(cardStyle)}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '24px', alignItems: 'start' }}>
          <FlightInfo icon={Plane} label="Flight" value={flight.flight} color="#22d3ee" currentTheme={currentTheme} span={3} />
          <FlightInfo icon={Clock} label="Arrival Time" value={flight.time} color="#60a5fa" currentTheme={currentTheme} span={3} valueColor="#60a5fa" />
          <FlightInfo icon={UserCircle} label="Guest Name" value={flight.guest} color="#a78bfa" currentTheme={currentTheme} span={4} fontSize="28px" />
          
          <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end' }}>
            {flight.simRequested && (
              <div style={{
                padding: '12px 20px',
                borderRadius: '16px',
                backgroundColor: 'rgba(251, 191, 36, 0.1)',
                border: '1px solid rgba(251, 191, 36, 0.2)'
              }}>
                <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#fbbf24' }}>SIM Requested</div>
              </div>
            )}
          </div>
        </div>

        <div style={{
          marginTop: '24px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '12px',
          padding: '16px',
          backgroundColor: currentTheme.noteBg,
          border: `1px solid ${currentTheme.noteBorder}`,
          borderRadius: '12px',
          transition: 'all 0.3s'
        }}>
          <FileText size={20} style={{ color: currentTheme.textSecondary, marginTop: '2px' }} />
          <div>
            <span style={{ fontSize: '14px', fontWeight: '600', color: currentTheme.textMuted }}>Notes: </span>
            <span style={{ fontSize: '14px', color: currentTheme.textSecondary }}>{flight.notes}</span>
          </div>
        </div>
      </div>

      <div style={{ padding: '32px', backgroundColor: currentTheme.middleSectionBg, transition: 'background 0.3s' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          <button style={styles.actionButton(
            'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            '0 4px 20px rgba(59, 130, 246, 0.3)'
          )}>
            <Upload size={20} />
            Upload Paging Pass
          </button>

          <button style={styles.actionButton(
            'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            '0 4px 20px rgba(139, 92, 246, 0.3)'
          )}>
            <User size={20} />
            Met Guest
          </button>

          <button style={styles.actionButton(
            'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            '0 4px 20px rgba(16, 185, 129, 0.3)'
          )}>
            <Check size={20} />
            Handed Over
          </button>
        </div>
      </div>

      <div style={{
        padding: '32px',
        backgroundColor: cardStyle.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background 0.3s'
      }}>
        <div style={{ display: 'flex', gap: '32px' }}>
          <Checkbox 
            label="Flight Landed" 
            checked={flight.flightLanded}
            onChange={() => onStatusChange(flight.id, 'flightLanded')}
            currentTheme={currentTheme}
          />
          <Checkbox 
            label="Driver Ready" 
            checked={flight.driverReady}
            onChange={() => onStatusChange(flight.id, 'driverReady')}
            currentTheme={currentTheme}
          />
        </div>

        <button style={{
          padding: '20px 32px',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
          border: 'none',
          boxShadow: '0 4px 20px rgba(220, 38, 38, 0.3)',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          cursor: 'pointer'
        }}>
          <Phone size={24} />
          Call Driver
        </button>
      </div>
    </div>
  );
};

const FlightInfo = ({ icon: Icon, label, value, color, currentTheme, span, fontSize = '36px', valueColor }) => (
  <div style={{ gridColumn: `span ${span}` }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
      <div style={{
        width: '40px',
        height: '40px',
        borderRadius: '12px',
        backgroundColor: `${color}1A`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Icon size={20} style={{ color }} />
      </div>
      <span style={{ fontSize: '14px', fontWeight: '500', color: currentTheme.textSecondary }}>{label}</span>
    </div>
    <div style={{ fontSize, fontWeight: 'bold', color: valueColor || currentTheme.text }}>{value}</div>
  </div>
);

const Checkbox = ({ label, checked, onChange, currentTheme }) => (
  <label style={{ display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}>
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      style={{
        width: '24px',
        height: '24px',
        borderRadius: '8px',
        cursor: 'pointer',
        accentColor: '#22d3ee'
      }}
    />
    <span style={{ fontSize: '18px', fontWeight: '600', color: currentTheme.textMuted }}>{label}</span>
  </label>
);