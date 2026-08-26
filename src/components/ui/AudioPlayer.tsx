"use client";

import { useState, useEffect, useRef } from "react";
import { audioManager } from "@/lib/audio";
import { motion, AnimatePresence } from "framer-motion";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [isHovered, setIsHovered] = useState(false);
  const [mounted, setMounted] = useState(false);
  const sliderRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    if (!audioManager) return;

    const unsubscribe = audioManager.subscribe((state) => {
      setIsPlaying(state.isPlaying);
      setVolume(state.volume);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  if (!mounted) return null;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioManager) return;
    audioManager.toggle();
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioManager) {
      audioManager.setVolume(val);
    }
  };

  return (
    <aside aria-label="Audio player" className="fixed bottom-5 left-5 z-[50] select-none">
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative flex items-center group"
      >
        {/* Main Floating Audio Pill */}
        <button
          type="button"
          onClick={handleToggle}
          aria-label={isPlaying ? "Mute background ambient music (press M)" : "Play background ambient music (press M)"}
          className={`relative flex items-center gap-3 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full border transition-all duration-300 backdrop-blur-xl shadow-2xl cursor-pointer ${
            isPlaying
              ? "bg-[var(--surface-elevated)]/95 border-[var(--border-accent)] shadow-[0_0_20px_rgba(200,169,126,0.15)]"
              : "bg-[var(--surface-elevated)]/85 border-[var(--border)] hover:border-[var(--border-accent)]/60 opacity-80 hover:opacity-100"
          }`}
        >
          {/* Animated Equalizer Waveform */}
          <div className="flex items-end gap-[3px] h-4 w-4.5 justify-center" aria-hidden="true">
            <span
              className={`w-[2.5px] rounded-full bg-[var(--accent)] transition-all duration-300 ${
                isPlaying ? "animate-eq-1" : "h-[3px] opacity-40"
              }`}
            />
            <span
              className={`w-[2.5px] rounded-full bg-[var(--accent)] transition-all duration-300 ${
                isPlaying ? "animate-eq-2" : "h-[3px] opacity-40"
              }`}
            />
            <span
              className={`w-[2.5px] rounded-full bg-[var(--accent)] transition-all duration-300 ${
                isPlaying ? "animate-eq-3" : "h-[3px] opacity-40"
              }`}
            />
            <span
              className={`w-[2.5px] rounded-full bg-[var(--accent)] transition-all duration-300 ${
                isPlaying ? "animate-eq-4" : "h-[3px] opacity-40"
              }`}
            />
          </div>

          {/* Text Label & Status */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-[family-name:var(--font-mono)] font-bold tracking-[0.14em] text-[var(--text-primary)] uppercase">
              {isPlaying ? "Sound On" : "Sound Off"}
            </span>

            {/* Glowing active indicator dot */}
            <span
              className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                isPlaying
                  ? "bg-[var(--accent)] shadow-[0_0_8px_var(--accent)] animate-pulse"
                  : "bg-[var(--text-dim)]"
              }`}
            />
          </div>

          {/* Keyboard shortcut hint [M] */}
          <span className="hidden sm:inline-block text-[8px] font-[family-name:var(--font-mono)] text-[var(--text-dim)] border border-[var(--border)] px-1.5 py-0.5 rounded bg-[var(--bg)]/80">
            M
          </span>
        </button>

        {/* Expanded Volume & Track Controls on Hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, x: -10, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute left-full ml-3 hidden sm:flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[var(--surface-card)]/95 border border-[var(--border-accent)]/50 backdrop-blur-xl shadow-2xl whitespace-nowrap"
            >
              {/* Track Title */}
              <div className="flex flex-col">
                <span className="text-[8px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] tracking-wider uppercase">
                  Soundtrack
                </span>
                <span className="text-[10px] font-[family-name:var(--font-mono)] text-[var(--accent)] font-semibold">
                  Elitempire Ambience
                </span>
              </div>

              <div className="h-6 w-px bg-[var(--border)]" />

              {/* Volume Slider */}
              <div className="flex items-center gap-2">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[var(--text-muted)] shrink-0"
                >
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>

                <input
                  ref={sliderRef}
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                  aria-label="Volume level"
                  className="w-16 h-1 bg-[var(--border)] rounded-lg appearance-none cursor-pointer accent-[var(--accent)]"
                />

                <span className="text-[9px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] w-6 text-right">
                  {Math.round(volume * 100)}%
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
}

// Mini Sound Toggle for Navbar / Headers
export function SoundToggleNavbar() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!audioManager) return;

    const unsubscribe = audioManager.subscribe((state) => {
      setIsPlaying(state.isPlaying);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  if (!mounted) return null;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioManager) return;
    audioManager.toggle();
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isPlaying ? "Mute audio" : "Play audio"}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 hover:bg-[var(--surface-elevated)] text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-primary)] transition-all duration-300 backdrop-blur-md cursor-pointer hover:border-[var(--border-accent)]/50"
    >
      <div className="flex items-end gap-[2px] h-3 w-3 justify-center" aria-hidden="true">
        <span
          className={`w-[2px] rounded-full bg-[var(--accent)] transition-all duration-300 ${
            isPlaying ? "animate-eq-1" : "h-[2px] opacity-40"
          }`}
        />
        <span
          className={`w-[2px] rounded-full bg-[var(--accent)] transition-all duration-300 ${
            isPlaying ? "animate-eq-2" : "h-[2px] opacity-40"
          }`}
        />
        <span
          className={`w-[2px] rounded-full bg-[var(--accent)] transition-all duration-300 ${
            isPlaying ? "animate-eq-3" : "h-[2px] opacity-40"
          }`}
        />
      </div>
      <span className="hidden sm:inline uppercase tracking-wider text-[9px] text-[var(--text-secondary)]">
        {isPlaying ? "Music" : "Music"}
      </span>
      <span
        className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
          isPlaying ? "bg-[var(--accent)] shadow-[0_0_6px_var(--accent)]" : "bg-[var(--text-dim)]"
        }`}
      />
    </button>
  );
}
