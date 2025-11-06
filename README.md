Readme · MD
Copy

# 🧠 Memory Match Challenge - Enhanced Edition

An advanced memory card matching game with multiple difficulty levels, timer, move counter, hints, and more!

## 🎮 Features

### Core Gameplay
- **Classic Memory Matching** - Flip cards to find matching pairs
- **Smooth Animations** - Beautiful card flip animations and transitions
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices

### Advanced Features
- **⏱️ Timer** - Track how long it takes to complete the game
- **🎯 Move Counter** - See how many moves you've made
- **✨ Match Tracker** - Visual progress of pairs found
- **⭐ Best Time** - Saves your best time for each difficulty level (using localStorage)
- **💡 Hint System** - Get 3 hints per game to reveal matching pairs
- **⏸️ Pause Function** - Pause the game at any time
- **🎖️ Rating System** - Get a star rating based on your performance

### Difficulty Levels
- **Easy** - 4x4 grid (8 pairs)
- **Medium** - 4x4 grid (8 pairs)
- **Hard** - 4x6 grid (12 pairs)

### Visual Enhancements
- **Gradient Background** - Beautiful purple gradient design
- **Glass Morphism** - Modern frosted glass effect on UI elements
- **Animated Stats** - Stats cards with hover effects
- **Win Modal** - Celebratory popup when you complete the game
- **Responsive Layout** - Adapts to all screen sizes

## 🚀 How to Play

1. **Select Difficulty** - Choose Easy, Medium, or Hard from the dropdown
2. **Click Cards** - Click on any card to flip it and reveal the symbol
3. **Find Matches** - Click a second card to find its match
4. **Match All Pairs** - Continue until all pairs are matched
5. **Use Hints Wisely** - You get 3 hints per game that flash matching pairs
6. **Pause If Needed** - Click the Pause button to take a break
7. **Beat Your Best** - Try to complete the game faster with fewer moves!

## 📊 Scoring System

Your final rating is based on:
- **Efficiency** - Fewer moves = better score
- **Speed** - Faster completion = better score

Rating Scale:
- ⭐⭐⭐⭐⭐ - Perfect/Near-Perfect
- ⭐⭐⭐⭐ - Excellent
- ⭐⭐⭐ - Good
- ⭐⭐ - Fair
- ⭐ - Keep Practicing!

## 🛠️ Technical Details

### Files Structure
```
├── index.html      # Main HTML structure with all UI elements
├── styles.css      # Complete styling with animations and responsive design
├── script.js       # Game logic with all features implemented
└── README.md       # This file
```

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Advanced styling with gradients, animations, and glass morphism
- **Vanilla JavaScript** - No frameworks, pure JS
- **LocalStorage API** - Persisting best times

### Key JavaScript Features
- Event listeners for all interactive elements
- Timer with setInterval
- LocalStorage for persistent data
- Dynamic DOM manipulation
- CSS class toggling for animations
- Array shuffling algorithm (Fisher-Yates)

## 🎨 Customization

### Changing Symbols
Edit the symbol arrays in `script.js`:
```javascript
const easySymbols = ['🎃', '🌟', '🍇', ...];
const mediumSymbols = ['🎃', '🌟', '🍇', ...];
const hardSymbols = ['🎃', '🌟', '🍇', ...];
```

### Changing Colors
Modify the gradient in `styles.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Adjusting Difficulty
Change grid size in CSS:
```css
.game-board {
    grid-template-columns: repeat(4, 100px);
}
```

## 📱 Responsive Breakpoints

- **Desktop** - Full size (800px+)
- **Tablet** - Medium size (768px - 800px)
- **Mobile** - Compact size (< 768px)

## 🎯 Learning Objectives

This project demonstrates:
- DOM manipulation
- Event handling
- CSS animations and transitions
- Local storage management
- Game state management
- Responsive design principles
- Modern CSS techniques (backdrop-filter, gradients)

## 🔧 Setup Instructions

1. Download all files (index.html, styles.css, script.js)
2. Place them in the same folder
3. Open `index.html` in a web browser
4. Start playing!

No build process or dependencies required!

## 🌟 Future Enhancement Ideas

- Add sound effects
- Add difficulty-based scoring multipliers
- Implement a leaderboard with multiple players
- Add keyboard navigation (arrow keys)
- Create themed card sets (animals, countries, etc.)
- Add accessibility features (screen reader support)
- Implement online multiplayer mode
- Add power-ups (freeze time, auto-match, etc.)

## 📝 Credits

Made with ❤️ for AppDev Club UMD

Original concept: Memory Card Matching Game
Enhanced by: [Your Name]

## 📄 License# game-website
