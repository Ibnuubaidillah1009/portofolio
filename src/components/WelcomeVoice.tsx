"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/** diset setelah sapaan diputar atau ditutup, supaya tidak terdengar lagi di kunjungan berikutnya */
const PLAYED_KEY = "welcome-voice-played";

const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

function hasPlayed() {
  try {
    return window.localStorage.getItem(PLAYED_KEY) === "1";
  } catch {
    return false;
  }
}

function remember() {
  try {
    window.localStorage.setItem(PLAYED_KEY, "1");
  } catch {
    /* penyimpanan diblokir: suara tetap jalan, hanya tidak diingat */
  }
  listeners.forEach((notify) => notify());
}

type Phase = "idle" | "playing" | "done";

/**
 * Sapaan suara untuk pengunjung baru: satu kalimat sambutan, diputar sekali.
 * Browser memblokir audio bersuara sebelum ada interaksi, jadi kalau `play()`
 * ditolak, sapaan langsung berbunyi pada sentuhan / klik / tombol pertama
 * pengunjung; pil kecil di kanan bawah tetap bisa ditekan atau ditutup.
 */
export default function WelcomeVoice({
  src,
  caption,
  label,
  dismissLabel,
}: {
  src: string;
  caption: string;
  label: string;
  dismissLabel: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const startedRef = useRef(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [failed, setFailed] = useState(false);

  // server: anggap sudah pernah diputar, jadi sapaan hanya muncul setelah hidrasi
  const played = useSyncExternalStore(subscribe, hasPlayed, () => true);

  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || startedRef.current) return;
    startedRef.current = true;
    audio.currentTime = 0;
    setPhase("playing");
    const started = audio.play();
    if (started) {
      started.catch(() => {
        startedRef.current = false;
        setPhase("idle");
      });
    }
  }, []);

  useEffect(() => {
    if (played) return;

    const audio = new Audio(src);
    audio.preload = "auto";
    audioRef.current = audio;

    let cancelled = false;
    let timeout = 0;

    const onEnded = () => {
      if (cancelled) return;
      setPhase("done");
      // biarkan pil memudar dulu, baru diingat supaya tidak berbunyi lagi
      timeout = window.setTimeout(() => {
        if (!cancelled) remember();
      }, 500);
    };
    // berkas hilang atau gagal didekode: jangan tinggalkan tombol yang tidak berfungsi
    const onError = () => {
      if (!cancelled) setFailed(true);
    };

    const gesture = (event: Event) => {
      if (pillRef.current?.contains(event.target as Node)) return;
      start();
      cleanupGesture();
    };
    const cleanupGesture = () => {
      window.removeEventListener("pointerdown", gesture, true);
      window.removeEventListener("keydown", gesture, true);
    };

    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    // coba putar langsung; kalau diblokir, tunggu interaksi pertama pengunjung
    const attempt = audio.play();
    if (attempt) {
      attempt
        .then(() => {
          if (cancelled) return;
          startedRef.current = true;
          setPhase("playing");
        })
        .catch(() => {
          if (cancelled) return;
          window.addEventListener("pointerdown", gesture, true);
          window.addEventListener("keydown", gesture, true);
        });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      cleanupGesture();
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audio.pause();
      audioRef.current = null;
    };
  }, [played, src, start]);

  const dismiss = useCallback(() => {
    audioRef.current?.pause();
    remember();
  }, []);

  if (played || failed) return null;

  const playing = phase === "playing";

  return (
    <div
      ref={pillRef}
      className="voice-pill fixed bottom-5 right-5 z-40 flex max-w-[min(calc(100vw-2.5rem),26rem)] items-stretch border border-line bg-black/90 backdrop-blur-sm"
      data-leaving={phase === "done" ? "true" : undefined}
    >
      <button
        type="button"
        onClick={start}
        aria-label={playing ? caption : label}
        className="flex min-h-11 cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-sm leading-snug"
      >
        <span aria-hidden="true" className="flex shrink-0 items-center justify-center text-white">
          {playing ? (
            <span className="voice-bars flex h-4 items-center gap-[3px]">
              <span className="voice-bar block h-4 w-[2px] bg-white" />
              <span className="voice-bar block h-4 w-[2px] bg-white" />
              <span className="voice-bar block h-4 w-[2px] bg-white" />
            </span>
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 9.5h3l4.5-3.5v12L7 14.5H4z" />
              <path d="M16 9a4 4 0 0 1 0 6" />
              <path d="M18.5 6.5a7.5 7.5 0 0 1 0 11" />
            </svg>
          )}
        </span>
        <span className={playing ? "text-gray-light" : "text-white"}>
          {playing ? caption : label}
        </span>
      </button>

      <button
        type="button"
        onClick={dismiss}
        aria-label={dismissLabel}
        className="flex w-11 shrink-0 cursor-pointer items-center justify-center border-l border-line text-base text-gray-mid transition-colors duration-300 hover:text-white"
      >
        <span aria-hidden="true">&times;</span>
      </button>
    </div>
  );
}
