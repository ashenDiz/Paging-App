import React from 'react';
import { RefreshCw, LogOut, Sun, Moon } from 'lucide-react';
import { styles } from '../styles/styles';

export const Header = ({ isDarkMode, toggleTheme, currentTheme }) => {
  return (
    <div style={styles.topBar(currentTheme.headerBg, currentTheme.cardBorder)}>
      <div style={styles.topBarContent}>
        <div style={styles.logo}>
          <div style={styles.logoImage}>
            <img 
              src="/lesstaxilogo.jpg" 
              alt="Company Logo" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'contain',
                borderRadius: '12px'
              }} 
            />
          </div>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>
              <span style={{ color: '#E3AF42' }}>Paging </span>
              <span style={{ color: currentTheme.text }}>App</span>
            </h1>
            <p style={{ fontSize: '14px', color: currentTheme.textSecondary, margin: 0 }}>
              Flight Guest Management
            </p>
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button 
            onClick={toggleTheme}
            style={styles.themeButton(currentTheme.buttonBg, currentTheme.text)}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button style={styles.button(currentTheme.buttonBg, currentTheme.text)}>
            <RefreshCw size={20} />
            Refresh
          </button>
          
          <button style={styles.signOutButton}>
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};