import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Trophy, Star, Users } from 'lucide-react';
import useGameStore from '../store/gameStore.js';

const Home = () => {
  const { songs, user, leaderboard } = useGameStore();

  return (
    <div className="p-4 space-y-6">
      {/* Hero Section */}
      <div className="text-center py-8">
        <h1 className="text-5xl font-bold text-text mb-4">
          Welcome to <span className="text-accent">RhythmVerse</span>
        </h1>
        <p className="text-lg text-text-muted mb-6">
          Tap to the beat, climb the leaderboards, own your rhythm.
        </p>
        <Link
          to="/game"
          className="btn btn-primary px-8 py-3 text-lg rounded-lg inline-flex items-center space-x-2"
        >
          <Play className="w-5 h-5" />
          <span>Start Playing</span>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-accent">{user.highScore.toLocaleString()}</div>
          <div className="text-sm text-text-muted">Your Best Score</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-accent">#{leaderboard.findIndex(entry => entry.userId === user.userId) + 1 || 'Unranked'}</div>
          <div className="text-sm text-text-muted">Global Rank</div>
        </div>
      </div>

      {/* Featured Songs */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-text flex items-center space-x-2">
          <Star className="w-6 h-6 text-accent" />
          <span>Featured Songs</span>
        </h2>
        
        <div className="space-y-3">
          {songs.map((song) => (
            <Link
              key={song.songId}
              to={`/game/${song.songId}`}
              className="card hover:bg-surface/80 transition-colors block"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-text">{song.title}</h3>
                  <p className="text-text-muted">by {song.artist}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-sm text-accent">
                      Difficulty: {'★'.repeat(song.difficultyLevel)}{'☆'.repeat(3 - song.difficultyLevel)}
                    </span>
                    <span className="text-sm text-text-muted">{song.bpm} BPM</span>
                  </div>
                </div>
                <Play className="w-8 h-8 text-accent" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Leaderboard Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-text flex items-center space-x-2">
            <Trophy className="w-6 h-6 text-accent" />
            <span>Top Players</span>
          </h2>
          <Link to="/leaderboard" className="text-accent hover:text-accent/80">
            View All
          </Link>
        </div>
        
        <div className="space-y-2">
          {leaderboard.slice(0, 3).map((entry, index) => (
            <div key={entry.userId} className="card">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  index === 0 ? 'bg-yellow-500 text-black' :
                  index === 1 ? 'bg-gray-400 text-black' :
                  'bg-orange-600 text-white'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-text">{entry.username}</div>
                  <div className="text-sm text-text-muted">{entry.accuracy}% accuracy</div>
                </div>
                <div className="text-lg font-bold text-accent">
                  {entry.highScore.toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;