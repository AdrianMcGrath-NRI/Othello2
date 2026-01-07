// Othello (Reversi) Game Logic following World Othello Federation rules

export const EMPTY = 0;
export const BLACK = 1;
export const WHITE = 2;

export const DIRECTIONS = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1],           [0, 1],
  [1, -1],  [1, 0],  [1, 1]
];

// Initialize an 8x8 board with the starting position
export const initializeBoard = () => {
  const board = Array(8).fill(null).map(() => Array(8).fill(EMPTY));
  // Starting position: center 4 squares
  board[3][3] = WHITE;
  board[3][4] = BLACK;
  board[4][3] = BLACK;
  board[4][4] = WHITE;
  return board;
};

// Check if a position is within the board
const isValidPosition = (row, col) => {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
};

// Check if placing a disc at (row, col) for player would flip any discs in a given direction
const checkDirection = (board, row, col, player, dRow, dCol) => {
  const opponent = player === BLACK ? WHITE : BLACK;
  let r = row + dRow;
  let c = col + dCol;
  let hasOpponent = false;

  // Move in the direction looking for opponent discs
  while (isValidPosition(r, c) && board[r][c] === opponent) {
    hasOpponent = true;
    r += dRow;
    c += dCol;
  }

  // Valid if we found opponent discs and ended with player's disc
  if (hasOpponent && isValidPosition(r, c) && board[r][c] === player) {
    return true;
  }

  return false;
};

// Get all discs that would be flipped by placing a disc at (row, col)
const getFlippedDiscs = (board, row, col, player) => {
  if (board[row][col] !== EMPTY) return [];

  const flipped = [];
  const opponent = player === BLACK ? WHITE : BLACK;

  for (const [dRow, dCol] of DIRECTIONS) {
    if (checkDirection(board, row, col, player, dRow, dCol)) {
      let r = row + dRow;
      let c = col + dCol;
      const tempFlipped = [];

      while (isValidPosition(r, c) && board[r][c] === opponent) {
        tempFlipped.push([r, c]);
        r += dRow;
        c += dCol;
      }

      flipped.push(...tempFlipped);
    }
  }

  return flipped;
};

// Check if a move is legal
export const isLegalMove = (board, row, col, player) => {
  if (board[row][col] !== EMPTY) return false;
  return getFlippedDiscs(board, row, col, player).length > 0;
};

// Get all legal moves for a player
export const getLegalMoves = (board, player) => {
  const moves = [];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if (isLegalMove(board, row, col, player)) {
        moves.push([row, col]);
      }
    }
  }
  return moves;
};

// Make a move and return the new board state
export const makeMove = (board, row, col, player) => {
  const flipped = getFlippedDiscs(board, row, col, player);
  if (flipped.length === 0) return null;

  const newBoard = board.map(row => [...row]);
  newBoard[row][col] = player;

  for (const [r, c] of flipped) {
    newBoard[r][c] = player;
  }

  return newBoard;
};

// Count discs for each player
export const countDiscs = (board) => {
  let black = 0;
  let white = 0;

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if (board[row][col] === BLACK) black++;
      else if (board[row][col] === WHITE) white++;
    }
  }

  return { black, white };
};

// Check if the game is over
export const isGameOver = (board) => {
  const blackMoves = getLegalMoves(board, BLACK);
  const whiteMoves = getLegalMoves(board, WHITE);
  return blackMoves.length === 0 && whiteMoves.length === 0;
};

// Get the winner (returns BLACK, WHITE, or null for tie)
export const getWinner = (board) => {
  const { black, white } = countDiscs(board);
  if (black > white) return BLACK;
  if (white > black) return WHITE;
  return null;
};
