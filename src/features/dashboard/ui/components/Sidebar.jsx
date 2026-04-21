import React from "react";
import { allSongs } from "../../api/songsApi";
import { useDispatch } from "react-redux";
import { playNewSong } from "../../../player/state/playerSlice";

/**
 * Sidebar component displays a list of all library songs on the left panel.
 */
const Sidebar = () => {
  const songs = allSongs(); // Get all songs from the JSON data
  const dispatch = useDispatch();

  return (
    <aside className="w-full h-full min-h-0 bg-[#121212] flex flex-col pt-2">
      {/* Header */}
      <div className="px-4 py-2 flex items-center justify-between text-gray-400">
        <div className="font-bold hover:text-white transition flex items-center gap-3 cursor-pointer text-[16px]">
          <svg role="img" height="24" width="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zM15.5 2.134A1 1 0 0 0 14 3v18a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V6.464a1 1 0 0 0-.5-.866l-6-3.464zM9 2a1 1 0 0 0-1 1v18a1 1 0 1 0 2 0V3a1 1 0 0 0-1-1z"></path>
          </svg>
          Your Library
        </div>
        <div className="flex items-center gap-2">
           <button className="hover:text-white hover:bg-[#1a1a1a] p-1.5 rounded-full transition flex items-center gap-1 font-semibold text-sm">
             <svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><path d="M15.25 8a.75.75 0 0 1-.75.75H8.75v5.75a.75.75 0 0 1-1.5 0V8.75H1.5a.75.75 0 0 1 0-1.5h5.75V1.5a.75.75 0 0 1 1.5 0v5.75h5.75a.75.75 0 0 1 .75.75z"></path></svg>
             <span className="hidden lg:inline">Create</span>
           </button>
           <button className="hover:text-white hover:bg-[#1a1a1a] p-1.5 rounded-full transition hidden lg:block">
             <svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><path d="M7.19 1A1.099 1.099 0 0 1 8.289 0h6.611A1.1 1.1 0 0 1 16 1.1v6.611a1.1 1.1 0 0 1-2.199 0V3.754l-5.694 5.694a.75.75 0 0 1-1.06-1.06l5.694-5.694H8.289A1.099 1.099 0 0 1 7.19 1zM2.81 15a1.099 1.099 0 0 1-1.099-1H8.322a1.1 1.1 0 0 1 0 2.2H1.71A1.1 1.1 0 0 1 .61 15V8.389a1.1 1.1 0 0 1 2.2 0v3.957l5.694-5.694a.75.75 0 0 1 1.06 1.06l-5.694 5.694h3.957a1.1 1.1 0 0 1 0 2.2H2.81z"></path></svg>
           </button>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="px-4 py-2 flex items-center gap-2">
        <button className="bg-[#242424] text-white px-3 py-1.5 rounded-full text-[13px] font-medium hover:bg-[#2a2a2a] transition">Playlists</button>
        <button className="bg-[#242424] text-white px-3 py-1.5 rounded-full text-[13px] font-medium hover:bg-[#2a2a2a] transition">Artists</button>
        <button className="bg-[#242424] text-white px-3 py-1.5 rounded-full text-[13px] font-medium hover:bg-[#2a2a2a] transition">Albums</button>
      </div>
      
      {/* Search and Sort */}
      <div className="px-4 py-1 flex items-center justify-between text-gray-400 mt-1">
        <button className="hover:text-white hover:bg-[#1a1a1a] p-1.5 rounded-full transition">
          <svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><path d="M7 1.75a5.25 5.25 0 1 0 0 10.5 5.25 5.25 0 0 0 0-10.5zM.25 7a6.75 6.75 0 1 1 12.096 4.12l3.184 3.185a.75.75 0 1 1-1.06 1.06L11.304 12.2A6.75 6.75 0 0 1 .25 7z"></path></svg>
        </button>
        <button className="flex items-center gap-2 hover:text-white hover:scale-105 transition text-[13px] font-semibold">
          Recents
          <svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><path d="M15 14.5H5V13h10v1.5zm0-5.75H5v-1.5h10v1.5zM15 3H5V1.5h10V3zM3 3H1V1.5h2V3zm0 5.75H1v-1.5h2v1.5zm0 5.75H1V13h2v1.5z"></path></svg>
        </button>
      </div>

      {/* All Songs List */}
      <div className="flex-1 min-h-0 overflow-y-auto px-2 pb-4 no-scrollbar">
        <ul className="space-y-1 mt-1">
          {songs.map((s, idx) => (
            <li 
              key={idx} 
              className="flex items-center gap-3 p-2 hover:bg-[#1a1a1a] rounded-md cursor-pointer transition"
              onClick={() => dispatch(playNewSong({ song: s, queue: songs, index: idx }))}
            >
              <img src={s.thumbnail} alt={s.title} className={`w-[48px] h-[48px] object-cover shadow-[0_4px_12px_rgba(0,0,0,0.5)] ${idx % 4 === 3 ? "rounded-full" : "rounded-md"}`} />
              <div className="flex-1 overflow-hidden flex flex-col justify-center">
                <p className="text-white text-[15px] font-medium truncate">{s.title}</p>
                <div className="flex items-center text-[13px] text-[#a7a7a7] truncate gap-1">
                  {idx === 0 && <span className="text-green-500 mr-1"><svg role="img" height="12" width="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8z"></path><path d="M11.75 5.8a.75.75 0 0 0-1.06-1.06L7.04 8.35 5.3 6.6a.75.75 0 0 0-1.06 1.06l2.27 2.28 5.24-4.14z"></path></svg></span>}
                  {idx % 4 === 3 ? "Artist" : (idx % 2 === 0 ? "Playlist • Shivanshi" : "Album • " + s.artist)}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
