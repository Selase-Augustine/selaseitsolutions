"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { getLaunchPhase, type LaunchConfig, type LaunchPhase } from "./launch-state";

const SESSION_KEY = "selase-launch-seen";
type ExperiencePhase = LaunchPhase | "reveal";

export function LaunchGate({ config, children }: { config: LaunchConfig; children: React.ReactNode }) {
  const [phase, setPhase] = useState<ExperiencePhase>(() => getLaunchPhase(config));
  const [count, setCount] = useState(10);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioContext = useRef<AudioContext | null>(null);

  const playTone = useCallback(() => {
    if (!soundEnabled || !audioContext.current) return;
    const context = audioContext.current;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = count <= 3 ? 620 : 480;
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.055, context.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.14);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.15);
  }, [count, soundEnabled]);

  useEffect(() => {
    if (phase !== "countdown" || window.sessionStorage.getItem(SESSION_KEY) !== "true") return;
    const timer = window.setTimeout(() => setPhase("normal"), 0);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "countdown") return;
    playTone();
    const timer = window.setTimeout(() => count > 1 ? setCount((value) => value - 1) : setPhase("reveal"), 1000);
    return () => window.clearTimeout(timer);
  }, [count, phase, playTone]);

  useEffect(() => {
    if (phase !== "reveal") return;
    window.sessionStorage.setItem(SESSION_KEY, "true");
    const timer = window.setTimeout(() => setPhase("normal"), 2500);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const toggleSound = async () => {
    if (soundEnabled) return setSoundEnabled(false);
    const context = audioContext.current || new window.AudioContext();
    audioContext.current = context;
    await context.resume();
    setSoundEnabled(true);
  };

  if (phase === "normal") return children;
  if (phase === "prelaunch") return <LaunchFrame><p className="launch-kicker">Launching soon</p><h1 className="launch-title">SELASE I.T. SOLUTIONS</h1><p className="launch-slogan">Technology Made Simple.</p><div className="launch-rule" /><p className="launch-copy">A practical technology solution centre for businesses, churches, NGOs and individuals.</p></LaunchFrame>;
  if (phase === "reveal") return <LaunchFrame live><p className="launch-kicker">We Are Live</p><h1 className="launch-title">SELASE I.T. SOLUTIONS</h1><p className="launch-slogan">Technology Made Simple.</p><div className="launch-live-dot"><span aria-hidden="true" /> Selase I.T. Solutions is officially launched.</div></LaunchFrame>;
  return <LaunchFrame><p className="launch-kicker">The next chapter begins in</p><p className="launch-count" aria-live="assertive" aria-atomic="true"><span className="sr-only">{count} seconds</span><span aria-hidden="true">{count}</span></p><button className="launch-sound" onClick={toggleSound}>{soundEnabled ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}{soundEnabled ? "Sound on" : "Enable sound"}</button><p className="launch-note">The countdown continues even when sound is off.</p></LaunchFrame>;
}

function LaunchFrame({ children, live = false }: { children: React.ReactNode; live?: boolean }) {
  return <main className={`launch-screen${live ? " launch-screen-live" : ""}`}><div className="launch-orbit launch-orbit-one" aria-hidden="true" /><div className="launch-orbit launch-orbit-two" aria-hidden="true" /><div className="launch-content">{children}</div></main>;
}

