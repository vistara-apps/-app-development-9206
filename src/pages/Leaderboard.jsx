import React from 'react';
import { Trophy, Medal, Star, Users } from 'lucide-react';
import useGameStore from '../store/gameStore.js';

const Leaderboard = () => {
  const { leaderboard, user } = useGameStore();

  const getRankIcon = (index) => {
    if (index === 0) return <Trophy className="w-6 h-6 text-yellow-500" />;
    if (index === 1) return <Medal className="w-6 h-6 text-gray-400" />;
    if (index === 2) return <Medal className="w-6 h-6 text-orange-600" />;
    return <Star className="w-6 h-6 text-text-muted" />;
  };

  const getRankStyle = (index) => {
    if (index === 0) return 'bg-yellow-500/10 border-yellow-500/30';
    if (index === 1) return 'bg-gray-400/10 border-gray-400/30';
    if (index === 2) return 'bg-orange-600/10 border-orange-600/30';
    return 'bg-surface border-gray-600/30';
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center py-4">
        <h1 className="text-3xl font-bold text-text mb-2 flex items-center justify-center space-x-2">
          <Trophy className="w-8 h-8 text-accent" />
          <span>Global Leaderboard</span>
        </h1>
        <p className="text-text-muted">
          Compete with players worldwide
        </p>
      </div>

      {/* User's Rank */}
      <div className="card bg-accent/10 border-accent/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Users className="w-6 h-6 text-accent" />
            <div>
              <div className="font-semibold text-text">Your Rank</div>
              <div className="text-sm text-text-muted">Keep climbing!</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-accent">
              #{leaderboard.findIndex(entry => entry.userId === user.userId) + 1 || 'Unranked'}
            </div>
            <div className="text-sm text-text-muted">
              {user.highScore.toLocaleString()} pts
            </div>
          </div>
        </div>
      </div>

      {/* Leaderboard List */}
      <div className="space-y-3">
        {leaderboard.map((entry, index) => (
          <div
            key={entry.userId}
            className={`card border-2 ${getRankStyle(index)} ${
              entry.userId === user.userId ? 'ring-2 ring-accent/50' : ''
            }`}
          >
            <div className="flex items-center space-x-4">
              {/* Rank */}
              <div className="flex items-center space-x-2">
                {getRankIcon(index)}
                <span className="text-2xl font-bold text-text">
                  {index + 1}
                </span>
              </div>

              {/* Player Info */}
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <span className={`font-semibold ${
                    entry.userId === user.userId ? 'text-accent' : 'text-text'
                  }`}>
                    {entry.username}
                  </span>
                  {entry.userId === user.userId && (
                    <span className="text-xs bg-accent text-black px-2 py-1 rounded-full">
                      YOU
                    </span>
                  )}
                </div>
                <div className="text-sm text-text-muted">
                  {entry.accuracy}% accuracy
                </div>
              </div>

              {/* Score */}
              <div className="text-right">
                <div className="text-xl font-bold text-text">
                  {entry.highScore.toLocaleString()}
                </div>
                <div className="text-xs text-text-muted">points</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {leaderboard.length === 0 && (
        <div className="text-center py-12">
          <Trophy className="w-16 h-16 text-text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">
            No scores yet
          </h3>
          <p className="text-text-muted">
            Be the first to set a high score!
          </p>
        </div>
      )}

      {/* Motivational Footer */}
      <div className="card bg-primary/10 border-primary/30 text-center">
        <h3 className="text-lg font-semibold text-text mb-2">
          Think you can do better?
        </h3>
        <p className="text-text-muted text-sm">
          Practice makes perfect. Keep playing to climb the ranks!
        </p>
      </div>
    </div>
  );
};

export default Leaderboard;