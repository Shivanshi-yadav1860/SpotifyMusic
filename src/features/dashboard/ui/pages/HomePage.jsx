import React, { useState } from "react";
import { useSearchParams } from "react-router";
import { allSongs } from "../../api/songsApi";
import SongCard from "../components/SongCard";
import { useDispatch } from "react-redux";
import { playNewSong } from "../../../player/state/playerSlice";

const HomePage = () => {
  const songs = allSongs();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") || "").toLowerCase();
  
  // Filter songs based on search
  const filteredSongs = query 
    ? songs.filter(s => s.title.toLowerCase().includes(query) || s.artist.toLowerCase().includes(query))
    : songs;

  // Slices for different shelves (only used when rarely not searching)
  const recentSongs = songs.slice(0, 6);
  const shelf1 = songs.slice(6, 14);
  const shelf2 = songs.slice(14, 22);

  return (
    <div className="relative isolate min-h-full pb-8">
      {/* Dynamic Gradient Background (simulated) */}
      <div className="absolute inset-0 h-80 bg-gradient-to-b from-[#3333A3] via-[#121212] to-[#121212] -z-10"></div>
      
      <div className="px-6 pt-6">
        {/* Header Section top pills */}
        <div className="flex gap-2 mb-6">
          <button className="px-4 py-1.5 bg-white text-black rounded-full text-sm font-semibold hover:scale-105 transition">All</button>
          <button className="px-4 py-1.5 bg-[#ffffff1a] text-white rounded-full text-sm font-semibold hover:bg-[#ffffff33] transition">Music</button>
          <button className="px-4 py-1.5 bg-[#ffffff1a] text-white rounded-full text-sm font-semibold hover:bg-[#ffffff33] transition">Podcasts</button>
        </div>

        {query ? (
          // --- SEARCH RESULTS VIEW ---
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-6">Search Results for "{query}"</h2>
            {filteredSongs.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 pb-4">
                {filteredSongs.map((elem, idx) => (
                  <div key={idx} onClick={() => dispatch(playNewSong({ song: elem, queue: filteredSongs, index: idx }))}>
                    <SongCard song={elem} onPlay={(song) => dispatch(playNewSong({ song, queue: filteredSongs, index: idx }))} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 font-semibold mt-10">No songs found for "{query}"</p>
            )}
          </section>
        ) : (
          // --- STANDARD HOMEPAGE VIEW ---
          <>
            {/* 2-Column Grid (Good Evening) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
              {recentSongs.map((song, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center bg-[#ffffff1a] hover:bg-[#ffffff33] rounded-md overflow-hidden cursor-pointer group transition h-16"
                  onClick={() => dispatch(playNewSong({ song, queue: recentSongs, index: idx }))}
                >
                  <img src={song.thumbnail} className="h-16 w-16 shadow-[0_8px_24px_rgba(0,0,0,0.5)]" alt="" />
                  <div className="flex-1 px-4 font-bold truncate text-sm">
                    {song.title}
                  </div>
                  {/* Small Play Button */}
                  <button className="mr-4 bg-green-500 text-black p-3 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-105"
                    onClick={(e)=>{e.stopPropagation(); if (dispatch) dispatch(playNewSong({ song, queue: recentSongs, index: idx }));}}
                  >
                    <svg role="img" height="16" width="16" viewBox="0 0 24 24" fill="currentColor">
                       <path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"></path>
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {/* Shelf 1 */}
            <section className="mb-8">
              <div className="flex items-end justify-between mb-4">
                <h2 className="text-2xl font-bold hover:underline cursor-pointer">Made For You</h2>
                <span className="text-sm text-gray-400 font-bold hover:underline cursor-pointer">Show all</span>
              </div>
              <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
                {shelf1.map((elem, idx) => (
                    <div key={idx} onClick={() => dispatch(playNewSong({ song: elem, queue: shelf1, index: idx }))}>
                      <SongCard song={elem} onPlay={(song) => dispatch(playNewSong({ song, queue: shelf1, index: idx }))} />
                    </div>
                  ))}
              </div>
            </section>

            {/* Shelf 2 */}
            <section className="mb-8">
              <div className="flex items-end justify-between mb-4">
                <h2 className="text-2xl font-bold hover:underline cursor-pointer">Trending Now</h2>
                <span className="text-sm text-gray-400 font-bold hover:underline cursor-pointer">Show all</span>
              </div>
              <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
                {shelf2.map((elem, idx) => (
                    <div key={idx} onClick={() => dispatch(playNewSong({ song: elem, queue: shelf2, index: idx }))}>
                      <SongCard song={elem} onPlay={(song) => dispatch(playNewSong({ song, queue: shelf2, index: idx }))} />
                    </div>
                  ))}
              </div>
            </section>

            {/* All Songs Catalog */}
            <section className="mb-8">
              <div className="flex items-end justify-between mb-4">
                <h2 className="text-2xl font-bold hover:underline cursor-pointer">All Songs Dashboard</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 pb-4">
                {songs.map((elem, idx) => (
                  <div key={idx} onClick={() => dispatch(playNewSong({ song: elem, queue: songs, index: idx }))}>
                    <SongCard song={elem} onPlay={(song) => dispatch(playNewSong({ song, queue: songs, index: idx }))} />
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

      </div>
    </div>
  );
};

export default HomePage;
