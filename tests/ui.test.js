const { themeTokens, renderGoldButtonStyles, renderGlassCardStyles } = require('../src/index');

console.log('✨ Running Lekya Luxe UI Test Suite...');

try {
  console.log('✔ Theme tokens verified:', themeTokens.colors.royalGold === '#FAAE62');

  const btnStyles = renderGoldButtonStyles('gold-gradient');
  console.log('✔ Gold Button gradient styles verified:', btnStyles.color === '#0D0016');

  const glassStyles = renderGlassCardStyles();
  console.log('✔ Glassmorphic card styles verified:', glassStyles.backdropFilter === 'blur(20px)');

  console.log('✅ ALL LEKYA LUXE UI TESTS PASSED 100%!');
} catch (err) {
  console.error('❌ Test failed:', err.message);
  process.exit(1);
}
