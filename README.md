# 🐍 Snake Game (JavaScript)

A classic Snake Game built using **HTML, CSS, and Vanilla JavaScript** with modern UI features like timer, score tracking, high score storage, and game modals.

---

## 🚀 Features

- 🎮 Smooth Snake movement
- 🍎 Random food generation (no overlap with snake)
- 📈 Score tracking
- 🏆 High score saved using `localStorage`
- ⏱️ Live timer (MM:SS format)
- 💀 Game Over modal
- 🔄 Restart functionality
- 🎯 Collision detection:
  - Wall collision
  - Self collision
- 🎨 Grid-based responsive board

---

## 🛠️ Tech Stack

- HTML
- CSS
- JavaScript (Vanilla)

---

## 📂 Project Structure

```
snake-game/
├── index.html   # Structure of the game UI
├── style.css    # Layout, grid, snake & food design
├── script.js    # Core game logic and interactions
├── assets/      # Images / sound effects (optional)
└── README.md    # Documentation
```

---

## ⚙️ How It Works

### 🧠 Game Logic

- Snake is represented as an array of coordinates.
- Each frame:
  - New head is calculated based on direction.
  - Snake moves forward.
  - Tail is removed (unless food is eaten).
- Game ends if:
  - Snake hits wall
  - Snake bites itself

---

### 🍎 Food Logic

- Food is randomly generated inside the grid.
- Ensures food does NOT spawn on snake body.

---

### 🏆 High Score

- Stored in browser using:
```js
localStorage.setItem('highscore', score);
