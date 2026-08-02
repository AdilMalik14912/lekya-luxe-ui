# Lekya Luxe UI (`lekya-luxe-ui`)

[![npm version](https://img.shields.io/badge/npm-v1.0.0-gold.svg)](https://lekya.in)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![design](https://img.shields.io/badge/Design_System-Luxury_Glassmorphism-purple.svg)](https://lekya.in)

Modern Luxury Dark Gold Glassmorphic React Component Library & Design System. Engineered for high-fashion D2C luxury brands at **Lekya Specs** (`lekya.in`).

---

## Design System Tokens

- **Obsidian Dark Base**: `#0D0016`
- **Royal Gold Accent**: `#FAAE62`
- **Diamond White Typography**: `#FEF6EE`
- **Glassmorphic Backdrop Blur**: `blur(20px)` with `1px solid rgba(250, 174, 98, 0.25)`

---

## Installation

```bash
npm install lekya-luxe-ui
```

---

## Usage Example

```javascript
const { themeTokens, renderGoldButtonStyles, renderGlassCardStyles } = require('lekya-luxe-ui');

// Apply luxury button styles
const primaryGoldBtn = renderGoldButtonStyles('gold-gradient');

// Apply backdrop glassmorphism to card container
const luxuryCard = renderGlassCardStyles();
```

---

## Running Unit Tests

```bash
npm test
```

---

## License

[MIT](LICENSE) © 2026 Adil Malik (Lekya Specs / Lekya Group)
