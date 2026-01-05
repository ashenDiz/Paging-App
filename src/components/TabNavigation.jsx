import React from 'react';
import { Search } from 'lucide-react';

export const TabNavigation = ({ activeTab, setActiveTab, currentTheme, searchQuery, setSearchQuery }) => {
  const tabStyle = (isActive) => ({
    padding: '16px 32px',
    fontWeight: '600',
    background: 'none',
    border: 'none',
    color: isActive ? '#22d3ee' : currentTheme.textSecondary,
    position: 'relative',
    cursor: 'pointer',
    transition: 'color 0.2s'
  });

  const activeIndicator = {
    position: 'absolute',
    bottom: '0',
    left: '0',
    right: '0',
    height: '4px',
    background: 'linear-gradient(90deg, #06b6d4 0%, #3b82f6 100%)',
    borderTopLeftRadius: '999px',
    borderTopRightRadius: '999px'
  };

  return (
    <div style={{ 
      backgroundColor: currentTheme.headerBg, 
      padding: '24px 32px 0',
      transition: 'background 0.3s'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '16px'
      }}>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: '8px', borderBottom: `2px solid ${currentTheme.cardBorder}` }}>
          <button onClick={() => setActiveTab('upcoming')} style={tabStyle(activeTab === 'upcoming')}>
            Upcoming
            {activeTab === 'upcoming' && <div style={activeIndicator}></div>}
          </button>
          
          <button onClick={() => setActiveTab('completed')} style={tabStyle(activeTab === 'completed')}>
            Completed
            {activeTab === 'completed' && <div style={activeIndicator}></div>}
          </button>
        </div>

        {/* Search Bar */}
        <div style={{ 
          position: 'relative',
          width: '350px'
        }}>
          <Search 
            style={{ 
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '20px',
              height: '20px',
              color: currentTheme.textSecondary,
              pointerEvents: 'none'
            }} 
          />
          <input
            type="text"
            placeholder="Search by flight number or guest name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '82%',
              padding: '12px 16px 12px 48px',
              backgroundColor: currentTheme.cardBg,
              border: `1px solid ${currentTheme.cardBorder}`,
              borderRadius: '12px',
              color: 'white',
              fontSize: '14px',
              outline: 'none',
              transition: 'all 0.2s',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#22d3ee';
              e.target.style.boxShadow = '0 0 0 3px rgba(34, 211, 238, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = currentTheme.cardBorder;
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>
      </div>
    </div>
  );
};