import { useState, useRef, useCallback, useEffect } from "react";

const MUTE_STORAGE_KEY = "doodle_app_muted";

export function useSoundEffects(initialMuted = false) {
  const [isMuted, setIsMuted] = useState(() => {
    try {
      const saved = localStorage.getItem(MUTE_STORAGE_KEY);
      return saved !== null ? JSON.parse(saved) : initialMuted;
    } catch {
      return initialMuted;
    }
  });

  const audioCtxRef = useRef(null);
  // const lastTickTimeRef = useRef(0);

  useEffect(() => {
    try {
      localStorage.setItem(MUTE_STORAGE_KEY, JSON.stringify(isMuted));
    } catch {
      // Ignore errors 
    }
  }, [isMuted]);

  const getContext = useCallback(() => {
    if (isMuted) return null;

    if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      audioCtxRef.current = new AudioCtx();
    }

    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }

    return audioCtxRef.current;
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  // Pencil Tick Sound
  const pencilBufferRef = useRef(null);
const pencilNodeRef = useRef(null); 

useEffect(() => {
  let cancelled = false;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  const decodeCtx = new AudioCtx();
  fetch(`${import.meta.env.BASE_URL}pencil-loop.wav`)
    .then((res) => res.arrayBuffer())
    .then((data) => decodeCtx.decodeAudioData(data))
    .then((buffer) => {
      if (!cancelled) pencilBufferRef.current = buffer;
    })
    .catch((err) => console.error("Pencil sound failed to load", err))
    .finally(() => decodeCtx.close().catch(() => {}));

  return () => {
    cancelled = true;
    try {
      pencilNodeRef.current?.source?.stop();
    } catch {
      // no errors
    }
    pencilNodeRef.current = null;
  };
}, []);

// Immediately silence the pencil loop when muted
useEffect(() => {
  const node = pencilNodeRef.current;
  if (isMuted && node) {
    node.gain.gain.setTargetAtTime(0, node.ctx.currentTime, 0.015);
  }
}, [isMuted]);

const playPencilTick = useCallback(() => {
  const ctx = getContext();
  if (!ctx || !pencilBufferRef.current) return;

  let node = pencilNodeRef.current;
  if (!node || node.ctx !== ctx) {
    try {
      node?.source?.stop();
    } catch {
      // no errors
    }

    const source = ctx.createBufferSource();
    source.buffer = pencilBufferRef.current;
    source.loop = true;

    const gain = ctx.createGain();
    gain.gain.value = 0;

    source.connect(gain).connect(ctx.destination);
    source.start();

    node = { ctx, source, gain };
    pencilNodeRef.current = node;
  }

  const now = ctx.currentTime;
  node.gain.gain.cancelScheduledValues(now);
  node.gain.gain.setTargetAtTime(0.5, now, 0.01);
  node.gain.gain.setTargetAtTime(0, now + 0.09, 0.03);
}, [getContext]);

  //Reaction Sound
  const playReactionPop = useCallback(() => {
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = 0.09;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(360, now);
    osc.frequency.exponentialRampToValueAtTime(720, now + duration);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }, [getContext]);

  //Whoosh Sound
  const playSendWhoosh = useCallback(() => {
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = 0.28;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.08 * white) / 1.08;
      lastOut = data[i];
      data[i] *= 2.5; 
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(1.8, now);
    filter.frequency.setValueAtTime(280, now);
    filter.frequency.exponentialRampToValueAtTime(1400, now + duration * 0.65);
    filter.frequency.exponentialRampToValueAtTime(600, now + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + duration * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + duration);
  }, [getContext]);

  useEffect(() => {
  return () => {
    audioCtxRef.current?.close();
    audioCtxRef.current = null;
  };
}, []);

  return {
    isMuted,
    setIsMuted,
    toggleMute,
    playPencilTick,
    playReactionPop,
    playSendWhoosh,
  };
}
