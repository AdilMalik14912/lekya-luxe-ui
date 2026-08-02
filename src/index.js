/**
 * Lekya Luxe UI — Modern Luxury Dark Gold Glassmorphic Design System
 * @author Adil Malik <dev.parceluncle@gmail.com>
 * @license MIT
 */

const themeTokens = {
  colors: {
    obsidian: '#0D0016',
    deepPurple: '#1A0024',
    royalGold: '#FAAE62',
    goldGlow: 'rgba(250, 174, 98, 0.35)',
    diamondWhite: '#FEF6EE',
    mutedViolet: '#9B7EA8'
  },
  glassmorphism: {
    background: 'rgba(13, 0, 22, 0.85)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(250, 174, 98, 0.25)',
    boxShadow: '0 12px 35px rgba(0, 0, 0, 0.6)'
  }
};

function renderGoldButtonStyles(variant = 'primary') {
  if (variant === 'gold-gradient') {
    return {
      background: 'linear-gradient(135deg, #D4893F 0%, #FAAE62 50%, #FCC48A 100%)',
      color: '#0D0016',
      fontWeight: 'bold',
      borderRadius: '9999px',
      padding: '12px 28px',
      boxShadow: '0 4px 20px rgba(250, 174, 98, 0.35)'
    };
  }
  return {
    background: 'rgba(250, 174, 98, 0.12)',
    border: '1px solid rgba(250, 174, 98, 0.4)',
    color: '#FAAE62',
    borderRadius: '9999px',
    padding: '12px 28px'
  };
}

function renderGlassCardStyles() {
  return themeTokens.glassmorphism;
}

module.exports = {
  themeTokens,
  renderGoldButtonStyles,
  renderGlassCardStyles
};
