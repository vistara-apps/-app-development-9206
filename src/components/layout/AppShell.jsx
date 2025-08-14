import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Home, Trophy, ShoppingBag, User, Music } from 'lucide-react';

const AppShell = ({ children }) => {
  const location = useLocation();
  const isGamePage = location.pathname.startsWith('/game');

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
    { path: '/shop', icon: ShoppingBag, label: 'Shop' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-screen-md mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Music className="w-6 h-6 text-accent" />
            <span className="text-xl font-bold text-text">RhythmVerse</span>
          </Link>
          
          {!isGamePage && (
            <div className="flex items-center space-x-4">
              <ConnectButton />
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-screen-md mx-auto w-full">
        {children}
      </main>

      {/* Bottom Navigation */}
      {!isGamePage && (
        <nav className="bg-surface border-t border-gray-700 sticky bottom-0">
          <div className="max-w-screen-md mx-auto px-4 py-2">
            <div className="flex justify-around">
              {navItems.map(({ path, icon: Icon, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex flex-col items-center py-2 px-3 rounded-md transition-colors ${
                    location.pathname === path
                      ? 'text-accent bg-accent/10'
                      : 'text-text-muted hover:text-text'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs mt-1">{label}</span>
                </Link>
              ))}
            </div>
          </div>
        </nav>
      )}
    </div>
  );
};

export default AppShell;