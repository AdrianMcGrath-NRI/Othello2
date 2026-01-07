// AI opponent for Othello game using minimax with alpha-beta pruning

import { 
  getLegalMoves, 
  makeMove, 
  isGameOver, 
  countDiscs,
  BLACK,
  WHITE
} from './gameLogic';

// Corner positions are highly valuable
const CORNER_POSITIONS = [[0, 0], [0, 7], [7, 0], [7, 7]];

// Positions adjacent to corners are risky (opponent might capture corner)
const ADJACENT_TO_CORNER = [
  [0, 1], [1, 0], [1, 1],
  [0, 6], [1, 6], [1, 7],
  [6, 0], [6, 1], [7, 1],
  [6, 6], [6, 7], [7, 6]
];

// Edge positions are valuable
const isEdge = (row, col) => {
  return row === 0 || row === 7 || col === 0 || col === 7;
};

// Evaluate the board position for the AI player
const evaluateBoard = (board, aiPlayer) => {
  const { black, white } = countDiscs(board);
  const opponent = aiPlayer === BLACK ? WHITE : BLACK;
  
  let score = 0;
  
  // Disc count difference
  const discDiff = aiPlayer === BLACK ? (black - white) : (white - black);
  score += discDiff;
  
  // Corner bonus
  let cornerScore = 0;
  for (const [row, col] of CORNER_POSITIONS) {
    if (board[row][col] === aiPlayer) cornerScore += 25;
    else if (board[row][col] === opponent) cornerScore -= 25;
  }
  score += cornerScore;
  
  // Penalty for positions adjacent to corners
  let adjacentPenalty = 0;
  for (const [row, col] of ADJACENT_TO_CORNER) {
    if (board[row][col] === aiPlayer) adjacentPenalty -= 10;
    else if (board[row][col] === opponent) adjacentPenalty += 10;
  }
  score += adjacentPenalty;
  
  // Edge bonus
  let edgeScore = 0;
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if (isEdge(row, col) && !CORNER_POSITIONS.some(([r, c]) => r === row && c === col)) {
        if (board[row][col] === aiPlayer) edgeScore += 5;
        else if (board[row][col] === opponent) edgeScore -= 5;
      }
    }
  }
  score += edgeScore;
  
  // Mobility: number of legal moves available
  const aiMoves = getLegalMoves(board, aiPlayer).length;
  const opponentMoves = getLegalMoves(board, opponent).length;
  score += (aiMoves - opponentMoves) * 2;
  
  return score;
};

// Minimax with alpha-beta pruning
const minimax = (board, depth, alpha, beta, maximizingPlayer, aiPlayer) => {
  if (depth === 0 || isGameOver(board)) {
    return evaluateBoard(board, aiPlayer);
  }
  
  const currentPlayer = maximizingPlayer ? aiPlayer : (aiPlayer === BLACK ? WHITE : BLACK);
  const legalMoves = getLegalMoves(board, currentPlayer);
  
  // If no legal moves, pass to the other player
  if (legalMoves.length === 0) {
    return minimax(board, depth - 1, alpha, beta, !maximizingPlayer, aiPlayer);
  }
  
  if (maximizingPlayer) {
    let maxEval = -Infinity;
    for (const [row, col] of legalMoves) {
      const newBoard = makeMove(board, row, col, currentPlayer);
      if (newBoard) {
        const evalScore = minimax(newBoard, depth - 1, alpha, beta, false, aiPlayer);
        maxEval = Math.max(maxEval, evalScore);
        alpha = Math.max(alpha, evalScore);
        if (beta <= alpha) break; // Alpha-beta pruning
      }
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const [row, col] of legalMoves) {
      const newBoard = makeMove(board, row, col, currentPlayer);
      if (newBoard) {
        const evalScore = minimax(newBoard, depth - 1, alpha, beta, true, aiPlayer);
        minEval = Math.min(minEval, evalScore);
        beta = Math.min(beta, evalScore);
        if (beta <= alpha) break; // Alpha-beta pruning
      }
    }
    return minEval;
  }
};

// Get the best move for the AI
export const getAIMove = (board, aiPlayer, difficulty = 3) => {
  const legalMoves = getLegalMoves(board, aiPlayer);
  
  if (legalMoves.length === 0) return null;
  
  // For easier difficulty, occasionally make random moves
  if (difficulty < 3 && Math.random() < 0.3) {
    return legalMoves[Math.floor(Math.random() * legalMoves.length)];
  }
  
  let bestMove = legalMoves[0];
  let bestScore = -Infinity;
  
  for (const [row, col] of legalMoves) {
    const newBoard = makeMove(board, row, col, aiPlayer);
    if (newBoard) {
      const score = minimax(newBoard, difficulty, -Infinity, Infinity, false, aiPlayer);
      if (score > bestScore) {
        bestScore = score;
        bestMove = [row, col];
      }
    }
  }
  
  return bestMove;
};
