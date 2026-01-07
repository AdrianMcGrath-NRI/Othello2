import React, { useState, useEffect } from 'react';
import Board from './Board';
import ScoreBoard from './ScoreBoard';
import Leaderboard from './Leaderboard';
import './Game.css';
import {
  initializeBoard,
  BLACK,
  WHITE,
  getLegalMoves,
  makeMove,
  isGameOver,
  getWinner,
  countDiscs
} from '../utils/gameLogic';
import { getAIMove } from '../utils/ai';
import { updateLeaderboard } from '../utils/leaderboard';

const Game = () => {
  const [board, setBoard] = useState(initializeBoard());
  const [currentPlayer, setCurrentPlayer] = useState(BLACK);
  const [legalMoves, setLegalMoves] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState(null);
  const [showLegalMoves, setShowLegalMoves] = useState(true);
  const [aiThinking, setAiThinking] = useState(false);
  const [leaderboardKey, setLeaderboardKey] = useState(0);

  const endGame = (finalBoard = board) => {
    setGameOver(true);
    const gameWinner = getWinner(finalBoard);
    setWinner(gameWinner);
    
    // Update leaderboard
    if (gameWinner === BLACK) {
      updateLeaderboard('win');
    } else if (gameWinner === WHITE) {
      updateLeaderboard('loss');
    } else {
      updateLeaderboard('tie');
    }
    
    // Force leaderboard to refresh
    setLeaderboardKey(prev => prev + 1);
  };

  const handleMove = (row, col) => {
    const newBoard = makeMove(board, row, col, currentPlayer);
    
    if (newBoard) {
      setBoard(newBoard);
      
      // Check if game is over
      if (isGameOver(newBoard)) {
        endGame(newBoard);
      } else {
        // Switch player
        setCurrentPlayer(currentPlayer === BLACK ? WHITE : BLACK);
      }
    }
  };

  const makeAIMove = async () => {
    setAiThinking(true);
    
    // Add a small delay so the AI doesn't move instantly
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const aiMove = getAIMove(board, WHITE, 3);
    
    if (aiMove) {
      const [row, col] = aiMove;
      handleMove(row, col);
    }
    
    setAiThinking(false);
  };

  // Update legal moves whenever board or current player changes
  useEffect(() => {
    if (!gameOver) {
      const moves = getLegalMoves(board, currentPlayer);
      setLegalMoves(moves);

      // Check if current player has no moves (must pass)
      if (moves.length === 0) {
        const opponent = currentPlayer === BLACK ? WHITE : BLACK;
        const opponentMoves = getLegalMoves(board, opponent);

        if (opponentMoves.length === 0) {
          // Game over - no moves for either player
          endGame();
        } else {
          // Pass turn to opponent
          setTimeout(() => {
            setCurrentPlayer(opponent);
          }, 500);
        }
      } else if (currentPlayer === WHITE && !aiThinking) {
        // AI's turn
        makeAIMove();
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board, currentPlayer, gameOver]);

  const handleCellClick = (row, col) => {
    // Only allow human player (BLACK) to click
    if (currentPlayer === BLACK && !gameOver && !aiThinking) {
      const isLegal = legalMoves.some(([r, c]) => r === row && c === col);
      if (isLegal) {
        handleMove(row, col);
      }
    }
  };

  const resetGame = () => {
    setBoard(initializeBoard());
    setCurrentPlayer(BLACK);
    setGameOver(false);
    setWinner(null);
    setAiThinking(false);
  };

  const { black, white } = countDiscs(board);

  return (
    <div className="game-container">
      <h1 className="game-title">Othello</h1>
      
      <ScoreBoard
        blackScore={black}
        whiteScore={white}
        currentPlayer={currentPlayer}
        gameOver={gameOver}
        winner={winner}
      />
      
      <Board
        board={board}
        onCellClick={handleCellClick}
        legalMoves={legalMoves}
        showLegalMoves={showLegalMoves}
      />
      
      <div className="game-controls">
        <button onClick={resetGame} className="control-button">
          New Game
        </button>
        <label className="toggle-label">
          <input
            type="checkbox"
            checked={showLegalMoves}
            onChange={(e) => setShowLegalMoves(e.target.checked)}
          />
          <span>Show Legal Moves</span>
        </label>
      </div>
      
      <Leaderboard key={leaderboardKey} />
    </div>
  );
};

export default Game;
