import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Pause, Play, Home, RotateCcw } from 'lucide-react';
import useGameStore from '../store/gameStore.js';
import Tile from '../components/game/Tile.jsx';
import GameUI from '../components/game/GameUI.jsx';

const Game = () => {
  const { songId } = useParams();
  const navigate = useNavigate();
  const gameAreaRef = useRef(null);
  const animationFrameRef = useRef(null);
  const startTimeRef = useRef(null);
  
  const {
    songs,
    currentSong,
    isPlaying,
    score,
    accuracy,
    combo,
    startGame,
    endGame,
    updateScore
  } = useGameStore();

  const [isPaused, setIsPaused] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeTiles, setActiveTiles] = useState([]);
  const [gameEnded, setGameEnded] = useState(false);
  const [tapEffects, setTapEffects] = useState([]);

  // Initialize game
  useEffect(() => {
    if (songId && !currentSong) {
      startGame(songId);
    } else if (!songId && songs.length > 0) {
      startGame(songs[0].songId);
    }
  }, [songId, currentSong, startGame, songs]);

  // Game loop
  const gameLoop = useCallback(() => {
    if (!isPlaying || isPaused || !currentSong || !startTimeRef.current) return;

    const now = Date.now();
    const elapsed = now - startTimeRef.current;
    setCurrentTime(elapsed);

    // Check if game should end
    if (elapsed >= currentSong.duration * 1000) {
      setGameEnded(true);
      endGame();
      return;
    }

    // Update active tiles
    const gameArea = gameAreaRef.current;
    if (!gameArea) return;

    const gameHeight = gameArea.offsetHeight;
    const fallDuration = 2000; // 2 seconds for tile to fall
    const noteChart = currentSong.noteChartData;
    
    // Add new tiles
    const upcomingNotes = noteChart.filter(note => 
      note.time <= elapsed + fallDuration && 
      note.time > elapsed + fallDuration - 100 && // 100ms window
      !activeTiles.some(tile => tile.id === note.id)
    );

    if (upcomingNotes.length > 0) {
      setActiveTiles(prev => [...prev, ...upcomingNotes.map(note => ({
        ...note,
        startTime: now,
        y: -60 // Start above screen
      }))]);
    }

    // Update tile positions and remove expired tiles
    setActiveTiles(prev => prev
      .map(tile => {
        const tileElapsed = now - tile.startTime;
        const progress = tileElapsed / fallDuration;
        const newY = -60 + (gameHeight + 120) * progress;
        
        return { ...tile, y: newY };
      })
      .filter(tile => {
        const tileElapsed = now - tile.startTime;
        // Remove tiles that have fallen off screen or are too old
        if (tileElapsed > fallDuration + 500) {
          // Missed tile - reduce accuracy if it was supposed to be hit
          if (tile.y > gameHeight - 200) {
            updateScore(0, false);
          }
          return false;
        }
        return true;
      })
    );

    animationFrameRef.current = requestAnimationFrame(gameLoop);
  }, [isPlaying, isPaused, currentSong, activeTiles, endGame, updateScore]);

  // Start game loop
  useEffect(() => {
    if (isPlaying && currentSong && !isPaused && !gameEnded) {
      if (!startTimeRef.current) {
        startTimeRef.current = Date.now();
      }
      animationFrameRef.current = requestAnimationFrame(gameLoop);
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, isPaused, gameEnded, gameLoop]);

  // Handle tile tap
  const handleTileTap = useCallback((tileId, event) => {
    const tile = activeTiles.find(t => t.id === tileId);
    if (!tile) return;

    const gameArea = gameAreaRef.current;
    if (!gameArea) return;

    const gameHeight = gameArea.offsetHeight;
    const hitZoneTop = gameHeight - 200;
    const hitZoneBottom = gameHeight - 100;

    // Check if tile is in hit zone
    if (tile.y >= hitZoneTop && tile.y <= hitZoneBottom) {
      // Calculate score based on accuracy
      const centerY = (hitZoneTop + hitZoneBottom) / 2;
      const distance = Math.abs(tile.y - centerY);
      const maxDistance = 50;
      const accuracyScore = Math.max(0, 100 - (distance / maxDistance) * 50);
      
      const points = Math.floor(accuracyScore * 10);
      updateScore(points, true);

      // Add tap effect
      const rect = gameArea.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      
      setTapEffects(prev => [...prev, {
        id: Date.now(),
        x,
        y
      }]);

      // Remove tap effect after animation
      setTimeout(() => {
        setTapEffects(prev => prev.filter(effect => effect.id !== Date.now()));
      }, 300);

      // Remove tapped tile
      setActiveTiles(prev => prev.filter(t => t.id !== tileId));
    } else {
      // Bad timing
      updateScore(0, false);
    }
  }, [activeTiles, updateScore]);

  // Handle pause/resume
  const togglePause = () => {
    setIsPaused(!isPaused);
    if (!isPaused) {
      // Pausing - store current time
      const elapsed = Date.now() - startTimeRef.current;
      setCurrentTime(elapsed);
    } else {
      // Resuming - adjust start time
      startTimeRef.current = Date.now() - currentTime;
    }
  };

  // Handle restart
  const handleRestart = () => {
    if (currentSong) {
      setActiveTiles([]);
      setCurrentTime(0);
      setGameEnded(false);
      setIsPaused(false);
      startTimeRef.current = null;
      startGame(currentSong.songId);
    }
  };

  if (!currentSong) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-text mb-4">Loading...</h2>
        </div>
      </div>
    );
  }

  if (gameEnded) {
    return (
      <div className="flex items-center justify-center h-screen bg-bg">
        <div className="card max-w-md w-full mx-4 text-center">
          <h2 className="text-3xl font-bold text-accent mb-4">Game Complete!</h2>
          <div className="space-y-4">
            <div>
              <div className="text-2xl font-bold text-text">{score.toLocaleString()}</div>
              <div className="text-text-muted">Final Score</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-lg font-semibold text-accent">{accuracy.toFixed(1)}%</div>
                <div className="text-sm text-text-muted">Accuracy</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-accent">{combo}</div>
                <div className="text-sm text-text-muted">Max Combo</div>
              </div>
            </div>
            <div className="flex space-x-3 pt-4">
              <button
                onClick={handleRestart}
                className="btn btn-primary flex-1 py-3 rounded-lg flex items-center justify-center space-x-2"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Play Again</span>
              </button>
              <button
                onClick={() => navigate('/')}
                className="btn btn-secondary flex-1 py-3 rounded-lg flex items-center justify-center space-x-2"
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-bg relative">
      {/* Game Header */}
      <div className="bg-surface border-b border-gray-700 p-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-text">{currentSong.title}</h2>
          <p className="text-sm text-text-muted">by {currentSong.artist}</p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={togglePause}
            className="btn btn-ghost p-2 rounded-full"
          >
            {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
          </button>
          <button
            onClick={() => navigate('/')}
            className="btn btn-ghost p-2 rounded-full"
          >
            <Home className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Game UI */}
      <GameUI
        score={score}
        accuracy={accuracy}
        combo={combo}
        progress={(currentTime / (currentSong.duration * 1000)) * 100}
      />

      {/* Game Area */}
      <div
        ref={gameAreaRef}
        className="flex-1 game-area relative"
        style={{ touchAction: 'none' }}
      >
        {/* Lane Dividers */}
        <div className="absolute inset-0 flex">
          {[0, 1, 2, 3].map(lane => (
            <div
              key={lane}
              className="flex-1 border-r border-gray-600/30"
              style={{ borderRightWidth: lane === 3 ? 0 : 1 }}
            />
          ))}
        </div>

        {/* Hit Zone */}
        <div
          className="absolute left-0 right-0 bg-accent/20 border-2 border-accent/50"
          style={{
            bottom: '100px',
            height: '100px'
          }}
        />

        {/* Active Tiles */}
        {activeTiles.map(tile => (
          <Tile
            key={tile.id}
            tile={tile}
            onTap={handleTileTap}
            gameAreaRef={gameAreaRef}
          />
        ))}

        {/* Tap Effects */}
        {tapEffects.map(effect => (
          <div
            key={effect.id}
            className="tap-effect"
            style={{
              left: effect.x - 25,
              top: effect.y - 25,
              width: 50,
              height: 50
            }}
          />
        ))}

        {/* Pause Overlay */}
        {isPaused && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="card text-center">
              <h3 className="text-2xl font-bold text-text mb-4">Paused</h3>
              <button
                onClick={togglePause}
                className="btn btn-primary px-6 py-3 rounded-lg flex items-center space-x-2 mx-auto"
              >
                <Play className="w-5 h-5" />
                <span>Resume</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Game;