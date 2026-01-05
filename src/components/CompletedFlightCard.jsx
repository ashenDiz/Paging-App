import React from 'react';
import { Check } from 'lucide-react';

export const CompletedFlightCard = ({ flight, currentTheme }) => {
  return (
    <div style={{
      backgroundColor: currentTheme.cardBg,
      border: '1px solid rgba(16, 185, 129, 0.3)',
      borderRadius: '24px',
      overflow: 'hidden',
      transition: 'all 0.3s'
    }}>
      <div style={{ padding: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '48px' }}>
            <InfoItem label="Flight" value={flight.flight} currentTheme={currentTheme} />
            <InfoItem label="Time" value={flight.time} currentTheme={currentTheme} />
            <InfoItem label="Guest" value={flight.guest} currentTheme={currentTheme} />
          </div>
          
          <div style={{
            padding: '16px 24px',
            borderRadius: '16px',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Check size={20} style={{ color: '#34d399' }} />
            <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#34d399' }}>Completed</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoItem = ({ label, value, currentTheme }) => (
  <div>
    <div style={{ fontSize: '14px', color: currentTheme.textSecondary, marginBottom: '8px' }}>{label}</div>
    <div style={{ fontSize: '28px', fontWeight: 'bold', color: currentTheme.textMuted }}>{value}</div>
  </div>
);