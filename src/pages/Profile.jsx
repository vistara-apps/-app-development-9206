import React, { useState } from 'react';
import { User, Trophy, Star, Settings, Edit3, Save, X } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import useGameStore from '../store/gameStore.js';

const Profile = () => {
  const { user, setUser, leaderboard } = useGameStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editedUsername, setEditedUsername] = useState(user.username);

  const userRank = leaderboard.findIndex(entry => entry.userId === user.userId) + 1;
  const userLeaderboardEntry = leaderboard.find(entry => entry.userId === user.userId);

  const handleSaveUsername = () => {
    if (editedUsername.trim()) {
      setUser({ username: editedUsername.trim() });
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditedUsername(user.username);
    setIsEditing(false);
  };

  const calculateLevel = (score) => {
    return Math.floor(score / 10000) + 1;
  };

  const calculateLevelProgress = (score) => {
    const currentLevelScore = (calculateLevel(score) - 1) * 10000;
    const nextLevelScore = calculateLevel(score) * 10000;
    return ((score - currentLevelScore) / (nextLevelScore - currentLevelScore)) * 100;
  };

  const level = calculateLevel(user.highScore);
  const levelProgress = calculateLevelProgress(user.highScore);

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center py-4">
        <h1 className="text-3xl font-bold text-text mb-2 flex items-center justify-center space-x-2">
          <User className="w-8 h-8 text-accent" />
          <span>Profile</span>
        </h1>
      </div>

      {/* Profile Card */}
      <div className="card">
        <div className="flex items-start justify-between mb-6">
          {/* Avatar & Username */}
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-2xl font-bold text-black">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div>
              {isEditing ? (
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={editedUsername}
                    onChange={(e) => setEditedUsername(e.target.value)}
                    className="input bg-bg border-gray-600 text-text"
                    placeholder="Enter username"
                    maxLength={20}
                  />
                  <button
                    onClick={handleSaveUsername}
                    className="btn btn-ghost p-2 text-green-500 hover:bg-green-500/10"
                  >
                    <Save className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="btn btn-ghost p-2 text-red-500 hover:bg-red-500/10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <h2 className="text-2xl font-bold text-text">{user.username}</h2>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="btn btn-ghost p-1 text-text-muted hover:text-text"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              )}
              <div className="flex items-center space-x-4 mt-1">
                <span className="text-text-muted">Level {level}</span>
                <span className="text-text-muted">
                  Rank #{userRank || 'Unranked'}
                </span>
              </div>
            </div>
          </div>

          {/* Settings */}
          <button className="btn btn-ghost p-2 text-text-muted hover:text-text">
            <Settings className="w-5 h-5" />
          </button>
        </div>

        {/* Level Progress */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-text-muted">Level Progress</span>
            <span className="text-sm text-accent">{levelProgress.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <div
              className="bg-accent h-3 rounded-full transition-all duration-300"
              style={{ width: `${levelProgress}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-text-muted mt-1">
            <span>{((level - 1) * 10000).toLocaleString()}</span>
            <span>{(level * 10000).toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card text-center">
          <Trophy className="w-8 h-8 text-accent mx-auto mb-2" />
          <div className="text-2xl font-bold text-text">
            {user.highScore.toLocaleString()}
          </div>
          <div className="text-sm text-text-muted">Best Score</div>
        </div>

        <div className="card text-center">
          <Star className="w-8 h-8 text-accent mx-auto mb-2" />
          <div className="text-2xl font-bold text-text">
            {userLeaderboardEntry?.accuracy.toFixed(1) || '0.0'}%
          </div>
          <div className="text-sm text-text-muted">Best Accuracy</div>
        </div>
      </div>

      {/* Cosmetics */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text mb-4 flex items-center space-x-2">
          <Star className="w-5 h-5 text-accent" />
          <span>Owned Cosmetics</span>
        </h3>
        
        {user.unlockedCosmetics.length > 0 ? (
          <div className="grid grid-cols-3 gap-3">
            {user.unlockedCosmetics.map((cosmeticId, index) => (
              <div
                key={cosmeticId}
                className="bg-surface rounded-lg p-4 text-center"
              >
                <div className="text-2xl mb-2">
                  {['🎨', '🌌', '⚡'][index % 3]}
                </div>
                <div className="text-xs text-text-muted">Cosmetic #{cosmeticId}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Star className="w-12 h-12 text-text-muted mx-auto mb-3" />
            <p className="text-text-muted">No cosmetics owned yet</p>
            <p className="text-sm text-text-muted mt-1">
              Visit the shop to personalize your experience!
            </p>
          </div>
        )}
      </div>

      {/* Wallet Connection */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text mb-4">Wallet Connection</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-text-muted text-sm">
              Connect your wallet for crypto payments and future Web3 features
            </p>
          </div>
          <ConnectButton />
        </div>
      </div>

      {/* Account Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text mb-4">Account</h3>
        <div className="space-y-3">
          <button className="btn btn-outline w-full justify-start">
            Reset Progress
          </button>
          <button className="btn btn-outline w-full justify-start text-red-500 border-red-500 hover:bg-red-500 hover:text-white">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;