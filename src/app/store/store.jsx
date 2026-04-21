import { configureStore } from "@reduxjs/toolkit";
import playerReducer from "../../features/player/state/playerSlice";
import authReducer from "../../features/auth/state/authSlice";
import errorReducer from "../../shared/state/errorSlice";

export let store = configureStore({
  reducer: {
    player: playerReducer,
    auth: authReducer,
    error: errorReducer,
  },
});

export let dispatch = store.dispatch;
