import React from "react";

const SongCard = ({ song, onPlay }) => {
  return (
    <div className="bg-[#181818] p-3 sm:p-4 rounded-xl hover:bg-[#282828] transition-colors duration-300 cursor-pointer w-full min-w-[140px] sm:min-w-[180px] max-w-[250px] flex-shrink-0 group">
      {/* Thumbnail */}
      <div className="relative w-full aspect-square mb-4 shadow-[0_8px_24px_rgba(0,0,0,0.5)] rounded-md overflow-hidden">
        <img
          src={song.thumbnail}
          alt={song.title}
          className="w-full h-full object-cover"
        />

        {/* Play Button - Only shows on hover on the card */}
        <button
          onClick={(e) => {
             e.stopPropagation();
             if (onPlay) onPlay(song);
          }}
          className="absolute bottom-2 right-2 bg-green-500 text-black p-3 rounded-full shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105 hover:bg-green-400 z-10 flex items-center justify-center"
        >
          <svg role="img" height="24" width="24" viewBox="0 0 24 24" fill="currentColor">
             <path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"></path>
          </svg>
        </button>
      </div>

      {/* Song Info */}
      <div className="flex flex-col">
        <h3 className="text-white font-bold text-base truncate pb-1">
          {song.title}
        </h3>
        <p className="text-[#a7a7a7] text-sm font-semibold truncate line-clamp-2 white-space-normal">
          {song.artist}
        </p>
      </div>
    </div>
  );
};

export default SongCard;
