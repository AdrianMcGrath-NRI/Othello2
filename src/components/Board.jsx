import React from 'react';
import './Board.css';
import { EMPTY, BLACK, WHITE } from '../utils/gameLogic';

const Board = ({ board, onCellClick, legalMoves, showLegalMoves }) => {
  const isLegalMove = (row, col) => {
    return legalMoves.some(([r, c]) => r === row && c === col);
  };

  return (
    <div className="board">
      {board.map((row, rowIndex) => (
        <div key={rowIndex} className="board-row">
          {row.map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className={`cell ${isLegalMove(rowIndex, colIndex) && showLegalMoves ? 'legal-move' : ''}`}
              onClick={() => onCellClick(rowIndex, colIndex)}
            >
              {cell === BLACK && <div className="disc disc-black"></div>}
              {cell === WHITE && <div className="disc disc-white"></div>}
              {cell === EMPTY && isLegalMove(rowIndex, colIndex) && showLegalMoves && (
                <div className="legal-move-indicator"></div>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Board;
