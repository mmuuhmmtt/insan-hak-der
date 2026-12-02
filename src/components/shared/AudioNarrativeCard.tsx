"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Pause, Play, Volume2 } from "lucide-react";

interface AudioNarrativeCardProps {
  src: string;
  title: string;
  subtitle?: string;
  badgeLabel?: string;
  durationFallback?: string;
  className?: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function AudioNarrativeCard({
  src,
  title,
  subtitle,
  badgeLabel = "Sesli Anlatım",
  durationFallback = "00:00",
  className = "",
}: AudioNarrativeCardProps) {
  const pathname = usePathname();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);

  // Stop playback when leaving the page or navigating to another route
  useEffect(() => {
    const audio = audioRef.current;

    function stopAudio() {
      if (audio && !audio.paused) {
        audio.pause();
      }
      setIsPlaying(false);
    }

    window.addEventListener("pagehide", stopAudio);
    return () => {
      window.removeEventListener("pagehide", stopAudio);
      stopAudio();
    };
  }, [pathname]);

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio || hasError) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  }

  function handleSeek(nextSeconds: number) {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.max(0, Math.min(nextSeconds, duration || nextSeconds));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  }

  const progressPercent =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <div
      className={`rounded-2xl border border-brand-green-accent/30 bg-gradient-to-br from-brand-green-soft/75 via-surface-warm to-white p-4 shadow-xs sm:p-5 ${className}`}
    >
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const dur = e.currentTarget.duration;
          if (Number.isFinite(dur) && dur > 0) setDuration(dur);
        }}
        onDurationChange={(e) => {
          const dur = e.currentTarget.duration;
          if (Number.isFinite(dur) && dur > 0) setDuration(dur);
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
        }}
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green px-3 py-1 text-[11px] font-bold tracking-wide text-white uppercase">
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{badgeLabel}</span>
        </span>
        <span className="rounded-md bg-white px-2.5 py-0.5 text-xs font-bold text-brand-green-text ring-1 ring-border-warm tabular-nums">
          {duration > 0 ? formatTime(duration) : durationFallback}
        </span>
      </div>

      <div className="mt-3 flex items-start gap-3.5">
        <button
          type="button"
          onClick={togglePlay}
          disabled={hasError}
          aria-label={isPlaying ? `${title} sesini duraklat` : `${title} sesini dinle`}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-green text-white shadow-sm transition-colors hover:bg-brand-green-hover focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-green-accent/40 disabled:opacity-50 cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
          ) : (
            <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <h3 className="font-display text-base font-bold text-text-primary sm:text-lg">
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-0.5 text-xs leading-relaxed text-text-secondary sm:text-sm">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>

      {hasError ? (
        <p className="mt-3 text-xs font-medium text-brand-red-text">
          Ses dosyası şu anda yüklenemedi. Lütfen sayfayı yenileyerek tekrar deneyin.
        </p>
      ) : (
        <div className="mt-4 space-y-2">
          <div className="relative flex items-center">
            <input
              type="range"
              min={0}
              max={duration > 0 ? duration : 100}
              step={0.5}
              value={duration > 0 ? currentTime : 0}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label={`${title} ses ilerleme çubuğu`}
              style={{
                background: `linear-gradient(to right, #246f32 ${progressPercent}%, #e2ded5 ${progressPercent}%)`,
              }}
              className="h-2 w-full appearance-none rounded-full accent-brand-green cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between text-xs text-text-secondary tabular-nums">
            <span className="font-semibold text-text-primary">
              {formatTime(currentTime)}
            </span>
            <span className="font-medium text-text-muted">
              {duration > 0 ? formatTime(duration) : durationFallback}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
