// Helper functions for managing leaderboard stats in localStorage

export const getStats = () => {
  const savedStats = localStorage.getItem('othelloStats');
  return savedStats ? JSON.parse(savedStats) : { wins: 0, losses: 0, ties: 0 };
};

export const updateLeaderboard = (result) => {
  const stats = getStats();
  
  if (result === 'win') stats.wins++;
  else if (result === 'loss') stats.losses++;
  else if (result === 'tie') stats.ties++;
  
  localStorage.setItem('othelloStats', JSON.stringify(stats));
};
