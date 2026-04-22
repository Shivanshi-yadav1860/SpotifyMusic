import React from "react";
import { usePlayer } from "../../hooks/usePlayer";
import { useDispatch, useSelector } from "react-redux";
import { nextSong, prevSong } from "../../state/playerSlice";

// Helper function to format time
const formatTime = (timeInSeconds) => {
  if (isNaN(timeInSeconds)) return "0:00";
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = Math.floor(timeInSeconds % 60);
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

const Player = () => {
  const { togglePlayAndPause, seek, setVolume, currentTime, duration, volume } = usePlayer();
  const dispatch = useDispatch();
  const { currentPlayingSong, isPlaying } = useSelector((state) => state.player);

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    seek(percent * duration);
  };

  const handleVolumeChange = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setVolume(percent);
  };

  const progressPercent = duration ? (currentTime / duration) * 100 : 0;
  const volumePercent = volume !== undefined ? volume * 100 : 100;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-[#181818] border-t border-[#282828] px-4 flex items-center justify-between text-white z-50">
      
      {/* Left: Song Info */}
      <div className="flex items-center w-[50%] sm:w-[30%] min-w-[120px] sm:min-w-[180px]">
        {currentPlayingSong ? (
           <>
          <img 
            src={currentPlayingSong.image || currentPlayingSong.thumbnail || "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=150&auto=format&fit=crop"} 
            alt="Album Art" 
            className="h-14 w-14 rounded-md object-cover mr-4"
          />
          <div className="flex flex-col justify-center max-w-[200px]">
            <h4 className="text-sm font-semibold truncate hover:underline cursor-pointer">{currentPlayingSong.title || "Unknown Title"}</h4>
            <span className="text-xs text-[#a7a7a7] truncate hover:underline cursor-pointer pb-[1px]">{currentPlayingSong.artist || "Unknown Artist"}</span>
          </div>
          </>
        ) : (
          <div className="text-xs text-[#a7a7a7]">No song playing</div>
        )}
      </div>

      {/* Center: Player Controls */}
      <div className="flex flex-col items-center w-[50%] sm:w-[40%] max-w-[722px]">
        <div className="flex items-center gap-6 mb-1">
          {/* Previous Button */}
          <button 
            onClick={() => dispatch(prevSong())}
            className="text-[#a7a7a7] hover:text-white transition"
            aria-label="Previous"
          >
            <svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M3.3 1a.7.7 0 0 1 .7.7v5.15l9.95-5.744a.7.7 0 0 1 1.05.606v12.575a.7.7 0 0 1-1.05.607L4 9.149V14.3a.7.7 0 0 1-.7.7H1.7a.7.7 0 0 1-.7-.7V1.7a.7.7 0 0 1 .7-.7h1.6z"></path>
            </svg>
          </button>
          
          {/* Play/Pause Button */}
          <button
            onClick={togglePlayAndPause}
            className="bg-white text-black rounded-full p-2 hover:scale-105 transition flex items-center justify-center w-8 h-8"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M2.7 1a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7H2.7zm8 0a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-2.6z"></path>
              </svg>
            ) : (
              <svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.288V1.713z"></path>
              </svg>
            )}
          </button>

          {/* Next Button */}
          <button 
            onClick={() => dispatch(nextSong())}
            className="text-[#a7a7a7] hover:text-white transition"
            aria-label="Next"
          >
            <svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M12.7 1a.7.7 0 0 0-.7.7v5.15L2.05 1.107A.7.7 0 0 0 1 1.712v12.575a.7.7 0 0 0 1.05.607L12 9.149V14.3a.7.7 0 0 0 .7.7h1.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-1.6z"></path>
            </svg>
          </button>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full flex items-center gap-2 text-xs text-[#a7a7a7]">
          <span>{formatTime(currentTime)}</span>
          <div onClick={handleSeek} className="h-2 w-full flex items-center group cursor-pointer relative py-2">
             <div className="h-1 w-full bg-[#4d4d4d] rounded-full overflow-hidden">
                <div style={{ width: `${progressPercent}%` }} className="h-full bg-white group-hover:bg-[#1db954] transition-all duration-100 relative"></div>
             </div>
             {/* Scrub thumb */}
             <div style={{ left: `${progressPercent}%`, transform: 'translate(-50%, -50%)'}} className="absolute top-[50%] h-3 w-3 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow"></div>
          </div>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Right: Volume Controls */}
      <div className="hidden md:flex items-center justify-end w-[30%] min-w-[180px] gap-2 text-[#a7a7a7]">
        <button className="hover:text-white transition" aria-label="Volume">
           <svg role="presentation" height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.642 3.642 0 0 1-1.33-4.967 3.639 3.639 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3a2.139 2.139 0 0 0 0 3.7l5.8 3.35V2.8l-5.8 3.35zm8.683 4.29V5.56a2.75 2.75 0 0 1 0 4.88z"></path>
           </svg>
        </button>
        <div onClick={handleVolumeChange} className="h-2 w-24 flex items-center group cursor-pointer relative py-2">
             <div className="h-1 w-full bg-[#4d4d4d] rounded-full overflow-hidden">
                <div style={{ width: `${volumePercent}%` }} className="h-full bg-white group-hover:bg-[#1db954] transition-all duration-100"></div>
             </div>
             <div style={{ left: `${volumePercent}%`, transform: 'translate(-50%, -50%)'}} className="absolute top-[50%] h-3 w-3 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow"></div>
        </div>
      </div>

    </div>
  );
};

export default Player;
