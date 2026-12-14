"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The “PLAY & SCROLL” button from the Framer header.
 * Track: “Tech House Vibes” from Mixkit (free licence). Put your own MP3 in /public/audio and
 * change TRACK to swap it — the Framer version plays an uploaded copyrighted song, so it isn't copied here.
 */
const TRACK = "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3";

export function AudioToggle() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const onHide = () => {
      if (document.hidden) audio.current?.pause();
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      audio.current?.pause();
    };
  }, []);

  async function toggle() {
    if (!audio.current) {
      audio.current = new Audio(TRACK);
      audio.current.loop = true;
      audio.current.volume = 0.5;
      audio.current.addEventListener("pause", () => setPlaying(false));
      audio.current.addEventListener("play", () => setPlaying(true));
    }
    if (audio.current.paused) {
      try {
        await audio.current.play();
      } catch {
        setPlaying(false);
      }
    } else {
      audio.current.pause();
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "Pause music" : "Play music"}
      className="rise flex items-center gap-3 px-4 text-xs focus-visible:outline-paper [animation-delay:0.4s]"
    >
      <span className="hidden sm:inline">Play &amp; scroll</span>
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#b0b0b0] text-ink">
        {playing ? (
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
            <rect x="2" y="1" width="3" height="10" fill="currentColor" />
            <rect x="7" y="1" width="3" height="10" fill="currentColor" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
            <path d="M3 1.2v9.6L10.5 6z" fill="currentColor" />
          </svg>
        )}
      </span>
    </button>
  );
}
