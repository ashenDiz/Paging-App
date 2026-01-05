import React, { useState } from 'react';
import { theme } from './styles/theme';
import { styles } from './styles/styles';
import { Header } from './components/Header';
import { TabNavigation } from './components/TabNavigation';
import { FlightCard } from './components/FlightCard';
import { CompletedFlightCard } from './components/CompletedFlightCard';

function App() {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState(''); // Add search state
  
  const [flights, setFlights] = useState({
    upcoming: [
      {
        id: 1,
        flight: 'UL118',
        time: '08:20',
        guest: 'John Mall',
        notes: 'Here goes the paging notes',
        simRequested: true,
        flightLanded: true,
        driverReady: false
      },
      {
        id: 2,
        flight: 'EK649',
        time: '10:45',
        guest: 'Sarah Anderson',
        notes: 'VIP guest, wheelchair assistance needed',
        simRequested: false,
        flightLanded: false,
        driverReady: false
      },
      {
        id: 3,
        flight: 'QR324',
        time: '12:30',
        guest: 'Michael Chen',
        notes: 'Corporate client',
        simRequested: true,
        flightLanded: false,
        driverReady: true
      }
    ],
    completed: [
      {
        id: 4,
        flight: 'BA156',
        time: '06:15',
        guest: 'Emma Wilson',
        notes: 'Completed successfully',
        completedAt: '06:45'
      }
    ]
  });

  const currentTheme = isDarkMode ? theme.dark : theme.light;

  const handleStatusChange = (id, field) => {
    setFlights(prev => ({
      ...prev,
      upcoming: prev.upcoming.map(f => 
        f.id === id ? { ...f, [field]: !f[field] } : f
      )
    }));
  };

  // Filter function for search
  const filterFlights = (flightList) => {
    if (!searchQuery.trim()) {
      return flightList;
    }
    
    const query = searchQuery.toLowerCase();
    return flightList.filter(flight => 
      flight.flight.toLowerCase().includes(query) || 
      flight.guest.toLowerCase().includes(query)
    );
  };

  // Get filtered flights
  const filteredUpcoming = filterFlights(flights.upcoming);
  const filteredCompleted = filterFlights(flights.completed);

  return (
    <div style={styles.container(currentTheme.bg)}>
      <Header 
        isDarkMode={isDarkMode} 
        toggleTheme={() => setIsDarkMode(!isDarkMode)} 
        currentTheme={currentTheme} 
      />
      
      <TabNavigation 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        currentTheme={currentTheme}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <div style={{ padding: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Upcoming Flights */}
          {activeTab === 'upcoming' && filteredUpcoming.map((flight, index) => (
            <FlightCard
              key={flight.id}
              flight={flight}
              cardStyle={currentTheme.cardVariants[index % currentTheme.cardVariants.length]}
              currentTheme={currentTheme}
              onStatusChange={handleStatusChange}
            />
          ))}

          {/* No Results for Upcoming */}
          {activeTab === 'upcoming' && filteredUpcoming.length === 0 && searchQuery && (
            <div style={{ 
              textAlign: 'center', 
              padding: '64px 32px',
              backgroundColor: currentTheme.cardBg,
              borderRadius: '24px',
              border: `1px solid ${currentTheme.cardBorder}`
            }}>
              <div style={{ 
                fontSize: '18px', 
                color: currentTheme.textSecondary,
                marginBottom: '8px'
              }}>
                No flights found
              </div>
              <div style={{ 
                fontSize: '14px', 
                color: currentTheme.textSecondary,
                opacity: 0.7
              }}>
                No upcoming flights match "{searchQuery}"
              </div>
            </div>
          )}

          {/* Completed Flights */}
          {activeTab === 'completed' && filteredCompleted.map(flight => (
            <CompletedFlightCard
              key={flight.id}
              flight={flight}
              currentTheme={currentTheme}
            />
          ))}

          {/* No Results for Completed */}
          {activeTab === 'completed' && filteredCompleted.length === 0 && searchQuery && (
            <div style={{ 
              textAlign: 'center', 
              padding: '64px 32px',
              backgroundColor: currentTheme.cardBg,
              borderRadius: '24px',
              border: `1px solid ${currentTheme.cardBorder}`
            }}>
              <div style={{ 
                fontSize: '18px', 
                color: currentTheme.textSecondary,
                marginBottom: '8px'
              }}>
                No flights found
              </div>
              <div style={{ 
                fontSize: '14px', 
                color: currentTheme.textSecondary,
                opacity: 0.7
              }}>
                No completed flights match "{searchQuery}"
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;