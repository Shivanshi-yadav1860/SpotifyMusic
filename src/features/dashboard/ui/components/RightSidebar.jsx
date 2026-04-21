import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { play, pause } from "../../../player/state/playerSlice";

/**
 * RightSidebar displays the "Now Playing View" showing the currently active song with playback controllers.
 */
const RightSidebar = () => {
  const { currentPlayingSong, isPlaying } = useSelector((store) => store.player);
  const dispatch = useDispatch();

  const togglePlayAndPause = () => {
    if (isPlaying) {
      dispatch(pause());
    } else {
      dispatch(play());
    }
  };

  return (
    <div className="w-full h-full bg-[#121212] flex flex-col p-4 overflow-y-auto no-scrollbar relative rounded-lg">
      <div className="flex items-center justify-between font-bold mb-4 text-white text-[15px] truncate">
        <span className="truncate pr-4">{currentPlayingSong ? currentPlayingSong.title : "Now Playing View"}</span>
        <div className="flex gap-3">
          <button className="text-gray-400 hover:text-white transition hidden md:block">
             <svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><path d="M3 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm6.5 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zM16 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"></path></svg>
          </button>
          <button className="text-gray-400 hover:text-white transition rounded-full hover:bg-[#2a2a2a] p-1 -m-1">
             <svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M2.47 2.47a.75.75 0 0 1 1.06 0L8 6.94l4.47-4.47a.75.75 0 1 1 1.06 1.06L9.06 8l4.47 4.47a.75.75 0 1 1-1.06 1.06L8 9.06l-4.47 4.47a.75.75 0 0 1-1.06-1.06L6.94 8 2.47 3.53a.75.75 0 0 1 0-1.06z"></path>
             </svg>
          </button>
        </div>
      </div>

      {currentPlayingSong ? (
        <div className="flex flex-col gap-4">
          <div className="relative group rounded-md overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.5)]">
            <img
              src={currentPlayingSong.thumbnail}
              alt={currentPlayingSong.title}
              className="w-full aspect-square object-cover"
            />
            {/* Play/Pause Hover Overlay directly in right panel */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                onClick={togglePlayAndPause} 
                className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-black shadow-xl hover:scale-105 hover:bg-green-400 transition"
              >
                  {isPlaying ? (
                    <svg role="img" height="24" width="24" viewBox="0 0 24 24" fill="currentColor"><path d="M5.7 3a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7H5.7zm10 0a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7h-2.6z"></path></svg>
                  ) : (
                    <svg role="img" height="24" width="24" viewBox="0 0 24 24" fill="currentColor"><path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"></path></svg>
                  )}
              </button>
            </div>
          </div>
          
          <div className="flex justify-between items-start pt-2">
             <div className="flex flex-col flex-1 truncate pr-2">
                <h3 className="text-[24px] font-extrabold text-white hover:underline cursor-pointer truncate tracking-tight">{currentPlayingSong.title}</h3>
                <p className="text-[15px] font-medium text-[#a7a7a7] hover:underline cursor-pointer truncate mt-[2px]">{currentPlayingSong.artist}</p>
             </div>
             <button className="text-gray-400 hover:text-white mt-2 hover:scale-105 transition">
                <svg role="img" height="24" width="24" viewBox="0 0 24 24" fill="currentColor"><path d="M11 11V4h2v7h7v2h-7v7h-2v-7H4v-2h7z"></path></svg>
             </button>
          </div>
          
          <div className="bg-[#242424] rounded-lg p-4 mt-2 overflow-hidden relative cursor-pointer hover:bg-[#2a2a2a] transition group">
            <h4 className="font-bold text-[15px] text-white">About the artist</h4>
            <div className="mt-3 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-gray-500 overflow-hidden shadow-xl mb-3 border-4 border-[#121212] -ml-2">
                 <img src={currentPlayingSong.thumbnail} alt={currentPlayingSong.artist} className="w-full h-full object-cover"/>
              </div>
              <h5 className="font-bold text-[15px] text-white self-start">{currentPlayingSong.artist}</h5>
              <p className="text-gray-400 text-sm font-medium self-start mt-1">1,402,394 monthly listeners</p>
            </div>
            
            <button className="absolute top-4 right-4 text-white opacity-0 group-hover:opacity-100 bg-[#121212] px-3 py-1 rounded-full text-sm font-bold shadow-md hover:scale-105 transition">
               Follow
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center">
            <svg role="img" height="64" width="64" viewBox="0 0 24 24" fill="#a7a7a7" className="mb-4">
              <path d="M6 3h15v15.167a3.5 3.5 0 1 1-3.5-3.5H19V5H8v13.167a3.5 3.5 0 1 1-3.5-3.5H6V3zm0 13.667H4.5a1.5 1.5 0 1 0 1.5 1.5v-1.5zm13 0h-1.5a1.5 1.5 0 1 0 1.5 1.5v-1.5z"></path>
            </svg>
            <p className="text-gray-400 text-sm font-semibold max-w-[200px]">Play a song to see its details and controls here</p>
        </div>
      )}
    </div>
  );
};

export default RightSidebar;
