# Othello Game

A React-based implementation of Othello (Reversi) with AI opponent.

## Features

- **8x8 Green Grid Board**: Classic Othello board styled after the Hasbro game
- **Black and White Discs**: Realistic 3D-styled game pieces
- **Human vs AI**: Play against an intelligent AI opponent using minimax algorithm
- **Legal Move Highlighting**: Subtle indicators show valid moves (can be toggled on/off)
- **Score Display**: Real-time score tracking for both players
- **Leaderboard**: Tracks your wins, losses, ties, and win rate
- **Official Rules**: Follows World Othello Federation rules

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Game

Start the development server:
```bash
npm run dev
```

The game will be available at `http://localhost:5173/`

### Building for Production

```bash
npm run build
```

### Linting

```bash
npm run lint
```

## How to Play

1. You play as Black (dark discs)
2. The AI plays as White (light discs)
3. Click on any highlighted legal move to place your disc
4. The game automatically flips opponent discs according to Othello rules
5. The game ends when neither player has legal moves
6. The player with the most discs wins

## Technologies Used

- **React 19**: UI framework
- **Vite**: Build tool and dev server
- **CSS3**: Styling with gradients and animations
- **localStorage**: Persistent leaderboard storage

## Game Logic

The implementation follows official Othello/Reversi rules:
- 8x8 board with initial 4-disc setup
- Players alternate turns (or pass if no legal moves)
- Legal moves must flip at least one opponent disc
- Game ends when no player has legal moves
- Winner is determined by disc count

## AI Implementation

The AI opponent uses:
- Minimax algorithm with alpha-beta pruning
- Strategic position evaluation (corners, edges, mobility)
- Configurable difficulty levels

## License

This project is open source and available for educational purposes.

