import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Zap, ArrowRight, Sparkles } from 'lucide-react';

const TOTAL_SECONDS = 10;
const RING_RADIUS = 108;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const STAGE_MESSAGES = {
  10: 'Initializing Power Systems',
  9: 'Energizing Smart Home Solutions',
  8: 'Powering Up LED & Decorative Lighting',
  7: 'Spinning Up BLDC & Ceiling Fans',
  6: 'Charging Wires & Cables Network',
  5: 'Activating Switchgear & Protection',
  4: 'Calibrating Modular Switches',
  3: 'Final System Check',
  2: 'Peak Voltage Ready',
  1: 'Ignition Sequence',
  0: 'We Are Live!',
};

function playTone(audioCtx, frequency, duration, type = 'sine', volume = 0.09) {
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, audioCtx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration + 0.02);
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

export function LaunchCountdown({ onComplete }) {
  const [count, setCount] = useState(TOTAL_SECONDS);
  const [phase, setPhase] = useState('counting'); // 'counting' | 'launched' | 'exiting'
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  const canvasRef = useRef(null);
  const audioCtxRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setPhase('exiting');
    window.setTimeout(() => {
      if (onComplete) onComplete();
    }, 680);
  }, [onComplete]);

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next && !audioCtxRef.current && typeof window !== 'undefined') {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          audioCtxRef.current = new AudioCtx();
        }
      }
      if (next && audioCtxRef.current?.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      return next;
    });
  };

  // Lock page scrolling while overlay is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Allow Escape key to skip
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        finish();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finish]);

  // Spawn sparks / celebratory confetti burst
  const spawnBurst = useCallback((cx, cy, amount, isLaunch = false) => {
    const palette = ['#FFCF25', '#FDE047', '#38BDF8', '#FFFFFF', '#EF4444', '#60A5FA'];
    for (let i = 0; i < amount; i += 1) {
      const angle = (Math.PI * 2 * i) / amount + (Math.random() - 0.5) * 0.45;
      const speed = isLaunch ? 3 + Math.random() * 11 : 1.4 + Math.random() * 4.2;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isLaunch ? Math.random() * 3.5 : 0.4),
        size: isLaunch ? 3 + Math.random() * 6 : 1.8 + Math.random() * 2.8,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: isLaunch ? 0.008 + Math.random() * 0.012 : 0.02 + Math.random() * 0.022,
        shape: isLaunch && i % 3 === 0 ? 'rect' : 'circle',
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        gravity: isLaunch ? 0.14 : 0.04,
      });
    }
  }, []);

  // Particle + ambient electric dust animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const ambient = Array.from({ length: 42 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.9 + Math.random() * 2.2,
      vy: -(0.2 + Math.random() * 0.65),
      vx: (Math.random() - 0.5) * 0.3,
      alpha: 0.15 + Math.random() * 0.45,
      color: Math.random() > 0.45 ? '#FFCF25' : '#38BDF8',
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Ambient glowing motes
      for (const m of ambient) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = canvas.height + 10;
          m.x = Math.random() * canvas.width;
        }
        if (m.x < -10) m.x = canvas.width + 10;
        if (m.x > canvas.width + 10) m.x = -10;
        ctx.save();
        ctx.globalAlpha = m.alpha;
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Burst sparks & launch confetti
      const alive = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.life -= p.decay;
        p.rot += p.vRot;
        if (p.life > 0.01) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.shape === 'rect') {
            ctx.fillRect(-p.size, -p.size * 0.55, p.size * 2, p.size * 1.1);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          alive.push(p);
        }
      }
      particlesRef.current = alive;
      rafRef.current = window.requestAnimationFrame(draw);
    };

    rafRef.current = window.requestAnimationFrame(draw);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Countdown tick engine (10 -> 0 -> Launch Reveal -> Exit)
  useEffect(() => {
    if (phase !== 'counting') return undefined;

    if (count === 0) {
      setPhase('launched');
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      spawnBurst(cx, cy, 130, true);
      window.setTimeout(() => spawnBurst(cx * 0.55, cy * 0.65, 65, true), 260);
      window.setTimeout(() => spawnBurst(cx * 1.45, cy * 0.65, 65, true), 420);

      if (soundEnabled && audioCtxRef.current) {
        playTone(audioCtxRef.current, 523.25, 0.25, 'triangle', 0.11);
        window.setTimeout(() => playTone(audioCtxRef.current, 659.25, 0.25, 'triangle', 0.11), 110);
        window.setTimeout(() => playTone(audioCtxRef.current, 783.99, 0.35, 'triangle', 0.12), 220);
        window.setTimeout(() => playTone(audioCtxRef.current, 1046.5, 0.65, 'sine', 0.13), 340);
      }

      const exitTimer = window.setTimeout(finish, 2300);
      return () => window.clearTimeout(exitTimer);
    }

    const tickTimer = window.setTimeout(() => {
      const next = count - 1;
      setCount(next);
      setPulseKey((k) => k + 1);

      if (next > 0) {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        spawnBurst(cx, cy, next <= 3 ? 28 : 14, false);
        if (soundEnabled && audioCtxRef.current) {
          const pitch = next <= 3 ? 660 + (3 - next) * 110 : 440;
          playTone(audioCtxRef.current, pitch, next <= 3 ? 0.18 : 0.1, 'sine', 0.08);
        }
      }
    }, 1000);

    return () => window.clearTimeout(tickTimer);
  }, [count, phase, soundEnabled, spawnBurst, finish]);

  // Clean up audio context on unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  const progress = (TOTAL_SECONDS - count) / TOTAL_SECONDS;
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);
  const powerPct = Math.round(progress * 100);
  const isFinal = count <= 3 && count > 0;
  const isLaunched = phase === 'launched' || phase === 'exiting';

  return (
    <div
      className={`launch-overlay ${phase === 'exiting' ? 'is-exiting' : ''} ${isLaunched ? 'is-launched' : ''} ${isFinal ? 'is-final' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Sindhu Electricals Grand Launch Countdown"
    >
      {/* Animated Electric Circuit Background Grid & Spotlights */}
      <div className="launch-grid-bg" aria-hidden="true" />
      <div className="launch-glow-orb orb-1" aria-hidden="true" />
      <div className="launch-glow-orb orb-2" aria-hidden="true" />
      <div className="launch-beam beam-left" aria-hidden="true" />
      <div className="launch-beam beam-right" aria-hidden="true" />

      {/* Spark / Confetti Canvas */}
      <canvas ref={canvasRef} className="launch-canvas" aria-hidden="true" />

      {/* Shockwave flash on final launch */}
      {isLaunched && <div className="launch-flash-wave" aria-hidden="true" />}

      {/* Top Controls */}
      <div className="launch-top-controls">
        <button
          type="button"
          className="launch-control-btn"
          onClick={toggleSound}
          aria-label={soundEnabled ? 'Mute launch sound' : 'Enable launch sound'}
        >
          {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
        </button>

        <button
          type="button"
          className="launch-control-btn skip"
          onClick={finish}
          aria-label="Skip launch countdown"
        >
          <span>Skip Intro</span>
          <ArrowRight size={15} />
        </button>
      </div>

      {/* Center Stage */}
      <div className="launch-stage">
        {/* Brand Emblem */}
        <div className="launch-brand-pill">
          <img
            src="/images/sindhu-logo.png"
            alt="Sindhu Electricals & Smart Home Solutions"
            className="launch-brand-logo"
          />
        </div>

        <div className="launch-eyebrow">
          <Zap size={14} className="launch-eyebrow-icon" />
          <span>{isLaunched ? 'OFFICIAL GRAND LAUNCH' : 'GRAND LAUNCH COUNTDOWN'}</span>
          <Zap size={14} className="launch-eyebrow-icon" />
        </div>

        {/* Circular Power Gauge */}
        <div className="launch-ring-wrap">
          <span key={`rip-${pulseKey}`} className="launch-ripple" aria-hidden="true" />
          <span key={`rip2-${pulseKey}`} className="launch-ripple ripple-delay" aria-hidden="true" />

          <svg className="launch-ring-svg" viewBox="0 0 260 260" aria-hidden="true">
            <defs>
              <linearGradient id="sindhuLaunchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFCF25" />
                <stop offset="55%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>
            </defs>
            {/* Outer dashed rotating orbit */}
            <circle
              cx="130"
              cy="130"
              r="122"
              className="launch-ring-orbit"
            />
            {/* Track */}
            <circle
              cx="130"
              cy="130"
              r={RING_RADIUS}
              className="launch-ring-track"
            />
            {/* Depleting / Charging Progress Arc */}
            <circle
              cx="130"
              cy="130"
              r={RING_RADIUS}
              className="launch-ring-progress"
              stroke="url(#sindhuLaunchGrad)"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>

          {/* Center Digit or Launch Emblem */}
          <div className="launch-center-core">
            {isLaunched ? (
              <div className="launch-live-badge">
                <Sparkles size={34} className="launch-live-icon" />
                <span className="launch-live-text">LIVE</span>
              </div>
            ) : (
              <span key={count} className={`launch-digit ${isFinal ? 'digit-hot' : ''}`}>
                {count}
              </span>
            )}
          </div>
        </div>

        {/* Headlines & Status */}
        {isLaunched ? (
          <div className="launch-reveal-copy">
            <h1 className="launch-reveal-title">Welcome to Sindhu Electricals</h1>
            <p className="launch-reveal-sub">
              Complete Electrical, Lighting &amp; Smart Home Solutions — Now Live!
            </p>
            <button type="button" className="launch-enter-btn" onClick={finish}>
              <span>Explore Showroom</span>
              <ArrowRight size={17} />
            </button>
          </div>
        ) : (
          <div className="launch-status-block">
            <div key={count} className="launch-status-text">
              {STAGE_MESSAGES[count] || 'Powering Up...'}
            </div>

            <div className="launch-voltage-wrap" aria-label={`Power charge ${powerPct}%`}>
              <div className="launch-voltage-track">
                <div
                  className="launch-voltage-fill"
                  style={{ width: `${powerPct}%` }}
                />
              </div>
              <div className="launch-voltage-meta">
                <span>POWER CHARGE</span>
                <strong>{powerPct}%</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
