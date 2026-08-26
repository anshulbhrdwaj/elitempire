// Global Audio Manager for Background Ambience / Music
// Configured to be ON by default with immediate autoplay & interaction-fallback, full mute toggle, and cross-page state persistence.

type AudioStateListener = (state: { isPlaying: boolean; volume: number; isMuted: boolean }) => void;

class AudioManager {
  private static instance: AudioManager | null = null;
  private audio: HTMLAudioElement | null = null;
  private listeners: Set<AudioStateListener> = new Set();
  private isFading = false;
  private fadeTimer: number | null = null;
  private targetVolume = 0.35; // Ambient background volume
  private userMuted = false;
  private initialized = false;

  private constructor() {
    if (typeof window === "undefined") return;
    this.init();
  }

  public static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  private init() {
    if (this.initialized || typeof window === "undefined") return;
    this.initialized = true;

    // Check if the user has explicitly muted audio previously
    try {
      const savedMuted = localStorage.getItem("elitempire_audio_muted");
      if (savedMuted === "true") {
        this.userMuted = true;
      } else {
        this.userMuted = false;
      }

      const savedVol = localStorage.getItem("elitempire_audio_volume");
      if (savedVol !== null) {
        const parsed = parseFloat(savedVol);
        if (!isNaN(parsed) && parsed >= 0 && parsed <= 1) {
          this.targetVolume = parsed;
        }
      }
    } catch {
      this.userMuted = false;
    }

    const audio = new Audio("/music.mp3");
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = this.userMuted ? 0 : this.targetVolume;
    this.audio = audio;

    // Restore playback time if navigating between pages in the same session
    try {
      const savedTime = sessionStorage.getItem("elitempire_audio_time");
      if (savedTime) {
        const t = parseFloat(savedTime);
        if (!isNaN(t) && t > 0) {
          audio.currentTime = t;
        }
      }
    } catch {
      // Ignore
    }

    // Continuously save current time for smooth cross-page transition
    audio.addEventListener("timeupdate", () => {
      try {
        sessionStorage.setItem("elitempire_audio_time", audio.currentTime.toString());
      } catch {
        // Ignore
      }
    });

    audio.addEventListener("play", () => this.notify());
    audio.addEventListener("playing", () => this.notify());
    audio.addEventListener("pause", () => this.notify());
    audio.addEventListener("volumechange", () => this.notify());
    audio.addEventListener("ended", () => this.notify());

    // Auto-pause when user leaves the tab, auto-resume if it was playing
    let wasPlayingBeforeHidden = false;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (this.isPlaying()) {
          wasPlayingBeforeHidden = true;
          this.pause(false, false);
        }
      } else {
        if (wasPlayingBeforeHidden && !this.userMuted) {
          wasPlayingBeforeHidden = false;
          this.play(true).catch(() => {});
        }
      }
    });

    // Global keyboard shortcut 'M' to toggle mute/play
    window.addEventListener("keydown", (e) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "m" || e.key === "M") {
        this.toggle();
      }
    });

    // Start playback immediately by default (unless user explicitly muted previously)
    if (!this.userMuted) {
      const startAudio = () => {
        if (this.audio && !this.userMuted) {
          this.audio.volume = this.targetVolume;
          this.audio.play().then(() => {
            this.notify();
          }).catch(() => {
            // Browser autoplay blocked unprompted start; wait for first interaction
          });
        }
      };

      // 1. Direct autoplay attempt
      startAudio();

      // 2. Immediate user gesture fallback (ensures audio starts on first scroll, touch, or click)
      const gestureEvents = ["pointerdown", "touchstart", "click", "scroll", "wheel", "keydown", "mousemove"];
      const triggerOnFirstInteraction = () => {
        if (!this.userMuted && (!this.audio || this.audio.paused)) {
          startAudio();
        }
        gestureEvents.forEach((evt) => {
          window.removeEventListener(evt, triggerOnFirstInteraction, true);
        });
      };

      gestureEvents.forEach((evt) => {
        window.addEventListener(evt, triggerOnFirstInteraction, { once: true, passive: true, capture: true });
      });
    }
  }

  public subscribe(listener: AudioStateListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => this.listeners.delete(listener);
  }

  private notify() {
    const state = this.getState();
    this.listeners.forEach((listener) => listener(state));
  }

  public getState() {
    return {
      isPlaying: this.isPlaying(),
      volume: this.targetVolume,
      isMuted: this.userMuted,
    };
  }

  public isPlaying(): boolean {
    if (!this.audio) return false;
    return !this.audio.paused && !this.audio.ended;
  }

  public async play(fade = true): Promise<void> {
    if (!this.audio) this.init();
    if (!this.audio) return;

    this.userMuted = false;
    try {
      localStorage.setItem("elitempire_audio_muted", "false");
    } catch {}

    if (fade) {
      this.audio.volume = 0;
      const playPromise = this.audio.play();
      if (playPromise !== undefined) {
        await playPromise;
      }
      this.fadeTo(this.targetVolume, 500);
    } else {
      this.audio.volume = this.targetVolume;
      await this.audio.play();
    }
    this.notify();
  }

  public pause(fade = true, explicitUserMute = true): void {
    if (!this.audio || this.audio.paused) return;

    if (explicitUserMute) {
      this.userMuted = true;
      try {
        localStorage.setItem("elitempire_audio_muted", "true");
      } catch {}
    }

    if (fade) {
      this.fadeTo(0, 350, () => {
        this.audio?.pause();
        this.notify();
      });
    } else {
      this.audio.pause();
      this.notify();
    }
  }

  public toggle(): void {
    if (this.isPlaying()) {
      this.pause(true, true);
    } else {
      this.play(true).catch((err) => {
        console.warn("Audio play blocked by browser:", err);
      });
    }
  }

  public setVolume(vol: number): void {
    const clamped = Math.max(0, Math.min(1, vol));
    this.targetVolume = clamped;
    try {
      localStorage.setItem("elitempire_audio_volume", clamped.toString());
    } catch {}

    if (this.audio && !this.isFading) {
      this.audio.volume = clamped;
    }
    this.notify();
  }

  public getVolume(): number {
    return this.targetVolume;
  }

  private fadeTo(targetVol: number, durationMs: number, onComplete?: () => void) {
    if (!this.audio) return;
    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }

    this.isFading = true;
    const startVol = this.audio.volume;
    const stepTime = 25;
    const totalSteps = Math.max(1, Math.floor(durationMs / stepTime));
    let step = 0;

    this.fadeTimer = window.setInterval(() => {
      step++;
      const factor = step / totalSteps;
      if (this.audio) {
        this.audio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * factor));
      }

      if (step >= totalSteps) {
        if (this.fadeTimer) clearInterval(this.fadeTimer);
        this.fadeTimer = null;
        this.isFading = false;
        if (this.audio) this.audio.volume = targetVol;
        if (onComplete) onComplete();
      }
    }, stepTime);
  }
}

export const audioManager = typeof window !== "undefined" ? AudioManager.getInstance() : null;
export { AudioManager };
