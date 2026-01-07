import React from 'react';
import './ScoreBoard.css';
import { BLACK, WHITE } from '../utils/gameLogic';

const ScoreBoard = ({ blackScore, whiteScore, currentPlayer, gameOver, winner }) => {
  return (
    <div className="scoreboard">
      <div className={`score-item ${currentPlayer === BLACK && !gameOver ? 'active' : ''}`}>
        <div className="score-disc disc-black-small"></div>
        <div className="score-info">
          <div className="score-label">Black (You)</div>
          <div className="score-value">{blackScore}</div>
        </div>
      </div>
      
      <div className="game-status">
        {gameOver ? (
          <div className="game-over">
            <div className="status-text">Game Over!</div>
            <div className="winner-text">
              {winner === BLACK && 'Black Wins!'}
              {winner === WHITE && 'White Wins!'}
              {winner === null && "It's a Tie!"}
            </div>
          </div>
        ) : (
          <div className="current-turn">
            {currentPlayer === BLACK ? "Your Turn" : "AI Thinking..."}
          </div>
        )}
      </div>
      
      <div className={`score-item ${currentPlayer === WHITE && !gameOver ? 'active' : ''}`}>
        <div className="score-disc disc-white-small"></div>
        <div className="score-info">
          <div className="score-label">White (AI)</div>
          <div className="score-value">{whiteScore}</div>
        </div>
      </div>
    </div>
  );
};

export default ScoreBoard;
