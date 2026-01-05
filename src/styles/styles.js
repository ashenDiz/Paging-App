export const styles = {
  container: (bg) => ({
    minHeight: '100vh',
    background: bg,
    transition: 'background 0.3s'
  }),
  
  topBar: (headerBg, cardBorder) => ({
    backgroundColor: headerBg,
    borderBottom: `1px solid ${cardBorder}`,
    transition: 'all 0.3s'
  }),
  
  topBarContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px 32px'
  },
  
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  
  logoImage: {
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'white',
    padding: '4px',
    boxShadow: '0 10px 30px rgba(6, 182, 212, 0.2)'
  },
  
  button: (bg, color) => ({
    padding: '12px 24px',
    backgroundColor: bg,
    border: 'none',
    borderRadius: '12px',
    color: color,
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s'
  }),
  
  themeButton: (bg, color) => ({
    padding: '12px',
    backgroundColor: bg,
    border: 'none',
    borderRadius: '12px',
    color: color,
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s'
  }),
  
  signOutButton: {
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
    border: 'none',
    borderRadius: '12px',
    color: 'white',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  
  card: (cardStyle) => ({
    backgroundColor: cardStyle.bg,
    border: `1px solid ${cardStyle.border}`,
    borderRadius: '24px',
    overflow: 'hidden',
    transition: 'all 0.3s'
  }),
  
  cardHeader: (cardStyle) => ({
    background: cardStyle.gradient,
    borderBottom: `1px solid ${cardStyle.border}`,
    padding: '32px'
  }),
  
  actionButton: (gradient, shadow) => ({
    padding: '20px 24px',
    borderRadius: '16px',
    background: gradient,
    border: 'none',
    boxShadow: shadow,
    color: 'white',
    fontWeight: 'bold',
    fontSize: '18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    cursor: 'pointer'
  }),

  // Search Bar Styles
  searchContainer: {
    position: 'relative',
    width: '280px',
    marginBottom: '10px'
  },

  searchIcon: (textSecondary) => ({
    position: 'absolute',
    left: '16px',
    top: '50%',
    transform: 'translateY(-50%)',
    width: '20px',
    height: '20px',
    color: textSecondary,
    pointerEvents: 'none'
  }),

  searchInput: (cardBg, cardBorder) => ({
    width: '100%',
    padding: '12px 16px 12px 48px',
    backgroundColor: cardBg,
    border: `1px solid ${cardBorder}`,
    borderRadius: '12px',
    color: 'white',
    fontSize: '14px',
    outline: 'none',
    transition: 'all 0.2s'
  })
};