import { useState } from 'react';
import './Leaderboard.css';
import { getStats } from '../utils/leaderboard';

const Leaderboard = () => {
  // Initialize stats from localStorage using lazy initializer
  // Component will remount with new key when stats need to be refreshed
  const [stats] = useState(() => getStats());

  const totalGames = stats.wins + stats.losses + stats.ties;
  const winRate = totalGames > 0 ? ((stats.wins / totalGames) * 100).toFixed(1) : 0;

  return (
    <div className="leaderboard">
      <h3 className="leaderboard-title">Your Stats</h3>
      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-label">Wins</div>
          <div className="stat-value wins">{stats.wins}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Losses</div>
          <div className="stat-value losses">{stats.losses}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Ties</div>
          <div className="stat-value ties">{stats.ties}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Win Rate</div>
          <div className="stat-value winrate">{winRate}%</div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
