import { create } from 'zustand';

// Generate note chart based on BPM and difficulty
function generateNoteChart(bpm, duration, difficulty) {
  const notes = [];
  const noteInterval = (60 / bpm) * 1000; // milliseconds between beats
  const lanes = 4; // 4 lanes for tiles
  
  const notesPerBeat = difficulty; // more notes for higher difficulty
  const totalBeats = (duration * bpm) / 60;
  
  for (let beat = 0; beat < totalBeats; beat++) {
    for (let i = 0; i < notesPerBeat; i++) {
      const time = (beat * noteInterval) + (i * (noteInterval / notesPerBeat));
      const lane = Math.floor(Math.random() * lanes);
      const type = Math.random() < 0.1 ? 'special' : ['blue', 'purple', 'gold'][Math.floor(Math.random() * 3)];
      
      notes.push({
        time,
        lane,
        type,
        id: `${beat}-${i}-${lane}`
      });
    }
  }
  
  return notes.sort((a, b) => a.time - b.time);
}

// Mock data for songs
const mockSongs = [
  {
    songId: '1',
    title: 'Electric Pulse',
    artist: 'SynthWave Studios',
    difficultyLevel: 1,
    bpm: 120,
    duration: 90, // seconds
    noteChartData: generateNoteChart(120, 90, 1)
  },
  {
    songId: '2',
    title: 'Digital Dreams',
    artist: 'ByteBeat Collective',
    difficultyLevel: 2,
    bpm: 140,
    duration: 120,
    noteChartData: generateNoteChart(140, 120, 2)
  },
  {
    songId: '3',
    title: 'Neon Nights',
    artist: 'CyberSound',
    difficultyLevel: 3,
    bpm: 160,
    duration: 150,
    noteChartData: generateNoteChart(160, 150, 3)
  }
];

// Mock cosmetic items
const mockCosmetics = [
  {
    itemId: '1',
    name: 'Neon Glow Tiles',
    description: 'Make your tiles glow with neon colors',
    type: 'tile_skin',
    priceUSD: 2.99
  },
  {
    itemId: '2',
    name: 'Galaxy Background',
    description: 'Play among the stars with this cosmic background',
    type: 'background',
    priceUSD: 4.99
  },
  {
    itemId: '3',
    name: 'Lightning Effects',
    description: 'Add electric lightning effects to your taps',
    type: 'effect',
    priceUSD: 3.99
  }
];

// Mock leaderboard data
const mockLeaderboard = [
  { userId: '1', username: 'RhythmMaster', highScore: 98750, accuracy: 98.5 },
  { userId: '2', username: 'BeatDropper', highScore: 95230, accuracy: 96.8 },
  { userId: '3', username: 'TapKing', highScore: 92100, accuracy: 95.2 },
  { userId: '4', username: 'SyncQueen', highScore: 89650, accuracy: 94.1 },
  { userId: '5', username: 'GrooveBot', highScore: 87320, accuracy: 93.7 }
];

const useGameStore = create((set, get) => ({
  // User data
  user: {
    userId: 'user1',
    username: 'Player',
    highScore: 0,
    unlockedCosmetics: [],
    walletAddress: null
  },
  
  // Game state
  currentSong: null,
  gameSession: null,
  isPlaying: false,
  score: 0,
  accuracy: 100,
  combo: 0,
  
  // Data
  songs: mockSongs,
  cosmetics: mockCosmetics,
  leaderboard: mockLeaderboard,
  
  // Actions
  setUser: (userData) => set({ user: { ...get().user, ...userData } }),
  
  setCurrentSong: (song) => set({ currentSong: song }),
  
  startGame: (songId) => {
    const song = get().songs.find(s => s.songId === songId);
    if (song) {
      set({
        currentSong: song,
        isPlaying: true,
        score: 0,
        accuracy: 100,
        combo: 0,
        gameSession: {
          sessionId: Date.now().toString(),
          userId: get().user.userId,
          songId: songId,
          startTime: Date.now()
        }
      });
    }
  },
  
  endGame: () => {
    const { score, accuracy, user, currentSong } = get();
    const newHighScore = Math.max(score, user.highScore);
    
    set({
      isPlaying: false,
      user: { ...user, highScore: newHighScore },
      gameSession: null
    });
    
    // Update leaderboard if new high score
    if (score > user.highScore) {
      const leaderboard = get().leaderboard;
      const updatedLeaderboard = [
        ...leaderboard.filter(entry => entry.userId !== user.userId),
        {
          userId: user.userId,
          username: user.username,
          highScore: score,
          accuracy: accuracy
        }
      ].sort((a, b) => b.highScore - a.highScore);
      
      set({ leaderboard: updatedLeaderboard });
    }
  },
  
  updateScore: (points, accuracyHit) => {
    const { score, combo, accuracy } = get();
    const newCombo = accuracyHit ? combo + 1 : 0;
    const comboMultiplier = Math.floor(newCombo / 10) + 1;
    const newScore = score + (points * comboMultiplier);
    
    set({
      score: newScore,
      combo: newCombo,
      accuracy: accuracyHit ? accuracy : Math.max(0, accuracy - 1)
    });
  },
  
  unlockCosmetic: (itemId) => {
    const { user } = get();
    if (!user.unlockedCosmetics.includes(itemId)) {
      set({
        user: {
          ...user,
          unlockedCosmetics: [...user.unlockedCosmetics, itemId]
        }
      });
    }
  }
}));

export default useGameStore;