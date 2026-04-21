import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { pause, play, nextSong } from "../state/playerSlice";

export let usePlayer = () => {
  let dispatch = useDispatch();
  let audioRef = useRef(new Audio());
  
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  let { currentPlayingSong, isPlaying } = useSelector((store) => store.player);

  useEffect(() => {
    const audio = audioRef.current;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
    };

    const updateDuration = () => {
      setDuration(audio.duration);
    };
    
    const handleEnded = () => {
       dispatch(nextSong());
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [dispatch]);

  // run everytime when redux state get updated
  useEffect(() => {
    if (!currentPlayingSong) return;

    if (audioRef.current.src !== currentPlayingSong.url) {
        audioRef.current.src = currentPlayingSong.url;
        audioRef.current.play().catch(e => console.log('Autoplay prevented', e));
    }
  }, [currentPlayingSong]);

  // control of play and pause on the basis isPlaying event
  useEffect(() => {
    if (!currentPlayingSong || !audioRef.current.src) return;

    if (isPlaying) {
      audioRef.current.play().catch(e => console.log('Autoplay prevented', e));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  const togglePlayAndPause = () => {
    if (isPlaying) {
      dispatch(pause());
    } else {
      dispatch(play());
    }
  };

  const seek = (time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };
  
  const setVolume = (vol) => {
     audioRef.current.volume = vol;
  };

  return {
    togglePlayAndPause,
    seek,
    setVolume,
    currentTime,
    duration,
    volume: audioRef.current.volume
  };
};
