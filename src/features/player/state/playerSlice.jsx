import { createSlice } from "@reduxjs/toolkit";

let playerSlice = createSlice({
  name: "player",
  initialState: {
    queue: [],
    currentIndex: -1,
    currentPlayingSong: null,
    isPlaying: false,
  },
  reducers: {
    playNewSong: (state, action) => {
      // payload could be a song object, or { song, queue, index }
      // For simplicity in current app, let's just set the song.
      // If a queue is passed, use it, else make a queue of 1.
      if (action.payload.song && action.payload.queue) {
        state.queue = action.payload.queue;
        state.currentIndex = action.payload.index || 0;
        state.currentPlayingSong = action.payload.song;
      } else {
        // Fallback for old calls
        state.queue = [action.payload];
        state.currentIndex = 0;
        state.currentPlayingSong = action.payload;
      }
      state.isPlaying = true;
    },
    play: (state) => {
      state.isPlaying = true;
    },
    pause: (state) => {
      state.isPlaying = false;
    },
    nextSong: (state) => {
      if (state.queue.length > 0 && state.currentIndex < state.queue.length - 1) {
        state.currentIndex += 1;
        state.currentPlayingSong = state.queue[state.currentIndex];
        state.isPlaying = true;
      }
    },
    prevSong: (state) => {
      if (state.queue.length > 0 && state.currentIndex > 0) {
        state.currentIndex -= 1;
        state.currentPlayingSong = state.queue[state.currentIndex];
        state.isPlaying = true;
      }
    },
  },
});

export let { playNewSong, play, pause, nextSong, prevSong } = playerSlice.actions;
export default playerSlice.reducer;
