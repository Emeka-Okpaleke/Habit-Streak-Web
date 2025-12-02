"use client";

import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from "react";
import { Howl } from "howler";

interface SoundContextType {
  playClick: () => void;
  playSuccess: () => void;
  isMuted: boolean;
  toggleMute: () => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMuted, setIsMuted] = useState(false);
  const clickSoundRef = useRef<Howl | null>(null);
  const successSoundRef = useRef<Howl | null>(null);

  useEffect(() => {
    // Initialize sounds
    clickSoundRef.current = new Howl({
      src: ["/sounds/click.wav", "/sounds/click.mp3"],
      volume: 0.6,
      preload: true,
    });

    successSoundRef.current = new Howl({
      src: ["/sounds/success.wav", "/sounds/success.mp3"],
      volume: 0.7,
      preload: true,
    });

    return () => {
      clickSoundRef.current?.unload();
      successSoundRef.current?.unload();
    };
  }, []);

  const playClick = useCallback(() => {
    if (!isMuted && clickSoundRef.current) {
      clickSoundRef.current.play();
    }
  }, [isMuted]);

  const playSuccess = useCallback(() => {
    if (!isMuted && successSoundRef.current) {
      successSoundRef.current.play();
    }
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  return (
    <SoundContext.Provider value={{ playClick, playSuccess, isMuted, toggleMute }}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = (): SoundContextType => {
  const context = useContext(SoundContext);
  if (!context) {
    // Return no-op functions if used outside provider
    return {
      playClick: () => {},
      playSuccess: () => {},
      isMuted: false,
      toggleMute: () => {},
    };
  }
  return context;
};

export default SoundContext;
