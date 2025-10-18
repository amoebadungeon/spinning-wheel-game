# Job Fair Spinning Wheel Game

A Vue.js-based spinning wheel game for job fair attendees to win prizes. Features include prize probability, quantity management, multi-language support, and customizable styling.

## 📋 Features

- 🎡 **Spinning Wheel Animation** - Smooth, animated wheel with configurable prizes
- 🎁 **Prize Management** - Tracks prize quantities and removes prizes when depleted
- 🎯 **Probability System** - Each prize has a configurable winning probability
- 🌍 **Multi-language Support** - English, Bahasa Malaysia, and Chinese
- 🎨 **Customizable Styling** - Configure colors and effects via JSON
- 💫 **Different Prize Effects** - Unique animations for different prize tiers
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices

## 🚀 Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Extract or clone the project**
   ```bash
   cd spinning-wheel-game
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add prize images** (Optional)
   - Place your prize images in the `public/prizes/` folder
   - Supported formats: PNG, JPG, GIF
   - Recommended size: 200x200 pixels
   - File names should match those in `prizes.json`

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   - Navigate to `http://localhost:5173` (or the URL shown in terminal)

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder.

## 📁 Project Structure

```
spinning-wheel-game/
├── public/
│   ├── index.html              # Main HTML file
│   └── prizes/                 # Prize images folder
│       ├── grand-prize.png
│       ├── second-prize.png
│       ├── third-prize.png
│       └── consolation.png
│
├── src/
│   ├── assets/
│   │   └── styles.css          # Global styles
│   │
│   ├── components/
│   │   ├── SpinningWheel.vue   # Wheel component with logic
│   │   ├── PrizeDisplay.vue    # Prize winning popup
│   │   └── LanguageSelector.vue # Language switcher
│   │
│   ├── i18n/
│   │   ├── index.js            # i18n configuration
│   │   └── translations.js     # Translation texts
│   │
│   ├── data/
│   │   └── prizes.json         # Prize configuration
│   │
│   ├── App.vue                 # Main app component
│   └── main.js                 # Application entry point
│
├── package.json                # Dependencies and scripts
├── vite.config.js             # Vite configuration
└── README.md                   # This file
```

## ⚙️ Configuration

### Customizing Prizes

Edit `src/data/prizes.json` to configure prizes:

```json
{
  "prizes": [
    {
      "id": 1,
      "name": "Grand Prize",
      "nameTranslationKey": "prizes.grand",
      "quantity": 1,
      "probability": 5,
      "image": "/prizes/grand-prize.png",
      "color": "#FFD700",
      "textColor": "#000000",
      "prizeType": "grand",
      "description": "Laptop & Cash Prize"
    }
  ]
}
```

**Configuration Options:**

- `id` - Unique identifier for the prize
- `name` - Prize name (default language)
- `nameTranslationKey` - Key for translated name (optional)
- `quantity` - Number of prizes available
- `probability` - Winning probability (higher = more likely)
- `image` - Path to prize image
- `color` - Background color for wheel segment
- `textColor` - Text color for prize name
- `prizeType` - Type of prize (grand, second, third, consolation)
- `description` - Prize description

### Customizing Styles

Edit the `styles` section in `prizes.json`:

```json
{
  "styles": {
    "wheelBorderColor": "#333333",
    "wheelBorderWidth": "10px",
    "centerCircleColor": "#FFFFFF",
    "centerCircleSize": "80px",
    "pointerColor": "#FF0000"
  }
}
```

### Adding Languages

1. Edit `src/i18n/translations.js`
2. Add a new language object:

```javascript
export const translations = {
  en: { /* English translations */ },
  ms: { /* Malay translations */ },
  zh: { /* Chinese translations */ },
  es: { /* Spanish translations - NEW */ }
};
```

3. Update `LanguageSelector.vue` to add the new language button

## 🎮 How It Works

### Prize Selection Algorithm

1. **Filters Available Prizes** - Only considers prizes with `quantity > 0`
2. **Calculates Total Probability** - Sums all available prize probabilities
3. **Generates Random Number** - Creates random value between 0 and total probability
4. **Selects Prize** - Iterates through prizes, subtracting probability until reaching 0

### Data Persistence

Prize quantities are stored in memory during the session:

- When a prize is won, its quantity is reduced
- Updated data is stored in `window.gamePrizesData`
- Data persists until page reload

**For Production:** Replace memory storage with backend API calls to save data permanently.

## 🎨 Prize Effects

Different prize types have unique visual effects:

- **Grand Prize** - Golden border with pulsing glow + confetti animation
- **Second Prize** - Silver border with shake animation
- **Third Prize** - Bronze border with bounce animation
- **Consolation Prize** - Blue border with fade-in scale

## 📱 Responsive Design

The game adapts to different screen sizes:

- **Desktop**: 500px wheel
- **Tablet**: 350px wheel
- **Mobile**: 280px wheel

## 🔧 Troubleshooting

### Issue: Wheel not spinning

- Check browser console for errors
- Ensure all dependencies are installed (`npm install`)
- Verify prizes.json is valid JSON

### Issue: Images not showing

- Check image paths in prizes.json
- Ensure images are in `public/prizes/` folder
- Verify image file names match exactly

### Issue: Translations not working

- Check translations.js has all required keys
- Verify i18n plugin is properly installed
- Check browser console for missing translation warnings

## 📦 Dependencies

- **Vue 3** - Progressive JavaScript framework
- **Vue I18n** - Internationalization plugin
- **Vite** - Fast build tool and dev server

## 🤝 Support

For questions or issues:

1. Check this README file
2. Review the code comments
3. Check browser console for error messages

## 📄 License

© 2025 Mustaqeem Sopee. All rights reserved.

This project is for personal and educational use only. Commercial use is strictly prohibited without explicit permission from the author.

**Terms:**
- ✅ Personal use allowed
- ✅ Educational purposes allowed
- ✅ Modification for personal learning allowed
- ❌ Commercial use prohibited
- ❌ Redistribution for profit prohibited
- ❌ Sale of this software is prohibited

---
