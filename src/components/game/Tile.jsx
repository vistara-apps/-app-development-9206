import React from 'react';

const Tile = ({ tile, onTap, gameAreaRef }) => {
  const gameArea = gameAreaRef.current;
  if (!gameArea) return null;

  const laneWidth = gameArea.offsetWidth / 4;
  const tileWidth = laneWidth * 0.8;
  const x = (tile.lane * laneWidth) + (laneWidth - tileWidth) / 2;

  const handleTap = (event) => {
    event.preventDefault();
    event.stopPropagation();
    onTap(tile.id, event);
  };

  return (
    <div
      className={`tile ${tile.type} cursor-pointer select-none`}
      style={{
        left: x,
        top: tile.y,
        width: tileWidth,
        height: 60,
        zIndex: 10
      }}
      onClick={handleTap}
      onTouchStart={handleTap}
    >
      <div className="w-full h-full flex items-center justify-center">
        {tile.type === 'special' && (
          <div className="w-6 h-6 bg-white rounded-full opacity-80" />
        )}
      </div>
    </div>
  );
};

export default Tile;