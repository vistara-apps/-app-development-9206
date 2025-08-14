import React from 'react';

const GameUI = ({ score, accuracy, combo, progress }) => {
  return (
    <div className="bg-surface/90 p-4 space-y-3">
      {/* Progress Bar */}
      <div className="w-full bg-gray-700 rounded-full h-2">
        <div
          className="bg-accent h-2 rounded-full transition-all duration-300"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold text-accent">{score.toLocaleString()}</div>
          <div className="text-xs text-text-muted">Score</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-accent">{accuracy.toFixed(1)}%</div>
          <div className="text-xs text-text-muted">Accuracy</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-accent">{combo}</div>
          <div className="text-xs text-text-muted">Combo</div>
        </div>
      </div>
    </div>
  );
};

export default GameUI;