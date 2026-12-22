import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, VolumeX, Zap, ArrowRight, Rocket, PartyPopper } from 'lucide-react';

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
  1: 'Liftoff in a Moment!',
};

const PARTY_COLORS = [
  '#FFCF25', // Sindhu gold
  '#FDE047', // bright yellow
  '#38BDF8', // electric cyan
  '#FFFFFF', // crisp white
  '#EF4444', // festive red
  '#EC4899', // party magenta
  '#10B981', // emerald
  '#F97316', // vivid orange
  '#A78BFA', // violet
  '#1D4ED8', // royal blue
];

function createAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  return AudioCtx ? new AudioCtx() : null;
}

function playTone(audioCtx, frequency, duration, type = 'sine', volume = 0.085) {
  if (!audioCtx) return;
  try {
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  } catch {
    // Ignore blocked audio errors
  }
}

function playPartyPopSound(audioCtx) {
  if (!audioCtx) return;
  try {
    const now = audioCtx.currentTime;
    // Crisp celebratory popper crack using short filtered noise burst
    const sampleCount = Math.floor(audioCtx.sampleRate * 0.14);
    const buffer = audioCtx.createBuffer(1, sampleCount, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.18));
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.Q.setValueAtTime(0.9, now);
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start(now);

    // Joyful launch fanfare chord
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        playTone(audioCtx, freq, idx === notes.length - 1 ? 0.72 : 0.34, 'triangle', 0.1);
      }, idx * 70);
    });
  } catch {
    // Ignore blocked audio errors
  }
}

function drawStar(ctx, cx, cy, spikes, outerR, innerR) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i += 1) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
  ctx.fill();
}

export function LaunchCountdown({ onComplete }) {
  // Phases: 'ready' -> 'counting' -> 'party' (overlay fades out immediately, website opens with party pop!)
  const [phase, setPhase] = useState('ready');
  const [count, setCount] = useState(TOTAL_SECONDS);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [pulseKey, setPulseKey] = useState(0);
  const [curtainHidden, setCurtainHidden] = useState(false);

  const canvasRef = useRef(null);
  const partyCanvasRef = useRef(null);
  const audioCtxRef = useRef(null);
  const sparksRef = useRef([]);
  const confettiRef = useRef([]);
  const finishedRef = useRef(false);

  const tickMarks = useMemo(() => Array.from({ length: 60 }, (_, i) => i), []);

  const ensureAudio = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = createAudioContext();
    }
    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const completeAll = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (onComplete) onComplete();
  }, [onComplete]);

  // Spawn sparks during countdown
  const spawnSparks = useCallback((cx, cy, amount, isHot = false) => {
    const palette = isHot
      ? ['#FFCF25', '#EF4444', '#FFFFFF', '#FDE047']
      : ['#FFCF25', '#38BDF8', '#FFFFFF', '#60A5FA'];
    for (let i = 0; i < amount; i += 1) {
      const angle = (Math.PI * 2 * i) / amount + (Math.random() - 0.5) * 0.4;
      const speed = (isHot ? 2.4 : 1.6) + Math.random() * (isHot ? 5.6 : 3.6);
      sparksRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.6 + Math.random() * (isHot ? 3.2 : 2.2),
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: 0.018 + Math.random() * 0.02,
      });
    }
  }, []);

  // Spawn dramatic party popper cannon burst over the live website!
  const firePartyCannon = useCallback((originX, originY, baseAngleRad, spreadRad, countPerShot, powerMin, powerMax) => {
    for (let i = 0; i < countPerShot; i += 1) {
      const angle = baseAngleRad + (Math.random() - 0.5) * spreadRad;
      const speed = powerMin + Math.random() * (powerMax - powerMin);
      const roll = Math.random();
      const shape = roll < 0.5 ? 'ribbon' : roll < 0.72 ? 'rect' : roll < 0.88 ? 'circle' : 'star';
      confettiRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        w: shape === 'ribbon' ? 5 + Math.random() * 4 : 6 + Math.random() * 7,
        h: shape === 'ribbon' ? 14 + Math.random() * 14 : 4 + Math.random() * 5,
        size: 4 + Math.random() * 4,
        color: PARTY_COLORS[Math.floor(Math.random() * PARTY_COLORS.length)],
        shape,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        tilt: Math.random() * Math.PI * 2,
        vTilt: 0.08 + Math.random() * 0.14,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.04 + Math.random() * 0.06,
        gravity: 0.2 + Math.random() * 0.12,
        drag: 0.978 + Math.random() * 0.01,
        life: 1,
        decay: 0.0028 + Math.random() * 0.0032,
      });
    }
  }, []);

  const triggerPartyPop = useCallback(() => {
    setPhase('party');
    // Immediately allow scrolling & clicking on the real website underneath
    document.body.style.overflow = '';

    if (soundEnabled) {
      const ctx = audioCtxRef.current || createAudioContext();
      audioCtxRef.current = ctx;
      if (ctx?.state === 'suspended') ctx.resume().catch(() => {});
      playPartyPopSound(ctx);
    }

    const w = window.innerWidth;
    const h = window.innerHeight;
    // Volley 1: Twin lower-corner party popper cannons!
    firePartyCannon(0, h * 0.94, -Math.PI * 0.34, Math.PI * 0.34, 95, 11, 23);
    firePartyCannon(w, h * 0.94, -Math.PI * 0.66, Math.PI * 0.34, 95, 11, 23);
    // Center sky fan burst
    firePartyCannon(w * 0.5, h * 0.52, -Math.PI * 0.5, Math.PI * 1.15, 75, 6, 17);

    // Volley 2: Staggered golden streamer pop
    window.setTimeout(() => {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      firePartyCannon(nw * 0.08, nh * 0.88, -Math.PI * 0.3, Math.PI * 0.32, 55, 10, 20);
      firePartyCannon(nw * 0.92, nh * 0.88, -Math.PI * 0.7, Math.PI * 0.32, 55, 10, 20);
    }, 320);

    // Volley 3: High celebratory shower
    window.setTimeout(() => {
      const nw = window.innerWidth;
      firePartyCannon(nw * 0.25, -10, Math.PI * 0.5, Math.PI * 0.45, 40, 2, 7);
      firePartyCannon(nw * 0.75, -10, Math.PI * 0.5, Math.PI * 0.45, 40, 2, 7);
    }, 640);

    // Hide the curtain DOM shortly after transition finishes
    window.setTimeout(() => {
      setCurtainHidden(true);
    }, 680);

    // Remove party canvas cleanly after confetti completes
    window.setTimeout(() => {
      completeAll();
    }, 4400);
  }, [soundEnabled, firePartyCannon, completeAll]);

  const handleLaunchClick = () => {
    const ctx = soundEnabled ? ensureAudio() : null;
    setCount(TOTAL_SECONDS);
    setPulseKey((k) => k + 1);
    setPhase('counting');
    if (soundEnabled && ctx) {
      playTone(ctx, 520, 0.14, 'triangle', 0.09);
    }
    spawnSparks(window.innerWidth / 2, window.innerHeight / 2, 24, false);
  };

  const handleSkip = useCallback(() => {
    document.body.style.overflow = '';
    completeAll();
  }, [completeAll]);

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) ensureAudio();
      return next;
    });
  };

  // Lock body scroll only while curtain is covering the site
  useEffect(() => {
    if (phase === 'party') {
      document.body.style.overflow = '';
      return undefined;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [phase]);

  // Escape key skips immediately
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && phase !== 'party') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, handleSkip]);

  // Stage ambient starlight & sparks canvas (ready + counting)
  useEffect(() => {
    if (curtainHidden) return undefined;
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

    const motes = Array.from({ length: 56 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.7 + Math.random() * 2.2,
      vy: -(0.18 + Math.random() * 0.62),
      vx: (Math.random() - 0.5) * 0.25,
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.025 + Math.random() * 0.04,
      color: Math.random() > 0.42 ? '#FFCF25' : Math.random() > 0.5 ? '#38BDF8' : '#FFFFFF',
    }));

    let rafId = null;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        m.twinkle += m.twinkleSpeed;
        if (m.y < -12) {
          m.y = canvas.height + 12;
          m.x = Math.random() * canvas.width;
        }
        if (m.x < -12) m.x = canvas.width + 12;
        if (m.x > canvas.width + 12) m.x = -12;

        const alpha = 0.2 + ((Math.sin(m.twinkle) + 1) / 2) * 0.6;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = m.color;
        ctx.shadowColor = m.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const alive = [];
      for (const p of sparksRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.vx *= 0.975;
        p.life -= p.decay;
        if (p.life > 0.01) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          alive.push(p);
        }
      }
      sparksRef.current = alive;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [curtainHidden]);

  // Full-screen Party Popper Canvas over the live website (phase === 'party')
  useEffect(() => {
    if (phase !== 'party') return undefined;
    const canvas = partyCanvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = null;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const alive = [];
      for (const p of confettiRef.current) {
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 1.1;
        p.y += p.vy;
        p.rot += p.vRot;
        p.tilt += p.vTilt;
        p.life -= p.decay;

        if (p.life > 0.02 && p.y < canvas.height + 60) {
          const flip = Math.cos(p.tilt);
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.35));
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;

          if (p.shape === 'ribbon') {
            ctx.scale(1, Math.max(0.25, Math.abs(flip)));
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          } else if (p.shape === 'rect') {
            ctx.scale(Math.max(0.2, Math.abs(flip)), 1);
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          } else if (p.shape === 'star') {
            drawStar(ctx, 0, 0, 5, p.size * 1.15, p.size * 0.5);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.72, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          alive.push(p);
        }
      }
      confettiRef.current = alive;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [phase]);

  // 10-second countdown ticker
  useEffect(() => {
    if (phase !== 'counting') return undefined;

    if (count === 0) {
      triggerPartyPop();
      return undefined;
    }

    const timer = window.setTimeout(() => {
      const next = count - 1;
      if (next === 0) {
        setCount(0);
        triggerPartyPop();
        return;
      }
      setCount(next);
      setPulseKey((k) => k + 1);
      const isHot = next <= 3;
      spawnSparks(window.innerWidth / 2, window.innerHeight / 2, isHot ? 36 : 16, isHot);
      if (soundEnabled && audioCtxRef.current) {
        const pitch = isHot ? 660 + (3 - next) * 120 : 440 + (10 - next) * 14;
        playTone(audioCtxRef.current, pitch, isHot ? 0.19 : 0.095, 'sine', isHot ? 0.1 : 0.075);
      }
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [phase, count, soundEnabled, spawnSparks, triggerPartyPop]);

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
  const isFinal = phase === 'counting' && count <= 3 && count > 0;

  // Orbital luminous bead coordinates along the SVG ring
  const angleRad = progress * Math.PI * 2;
  const beadX = 130 + RING_RADIUS * Math.cos(angleRad);
  const beadY = 130 + RING_RADIUS * Math.sin(angleRad);

  return (
    <>
      {/* Grand Launch Curtain (fades open instantly at 0) */}
      {!curtainHidden && (
        <div
          className={`launch-overlay ${phase === 'party' ? 'is-exiting' : ''} ${phase === 'ready' ? 'is-ready' : ''} ${isFinal ? 'is-final' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Sindhu Electricals Grand Launch"
        >
          {/* Ambient aurora, sweeping spotlights & animated circuit grid */}
          <div className="launch-grid-bg" aria-hidden="true" />
          <div className="launch-glow-orb orb-1" aria-hidden="true" />
          <div className="launch-glow-orb orb-2" aria-hidden="true" />
          <div className="launch-glow-orb orb-3" aria-hidden="true" />
          <div className="launch-beam beam-left" aria-hidden="true" />
          <div className="launch-beam beam-right" aria-hidden="true" />
          <canvas ref={canvasRef} className="launch-canvas" aria-hidden="true" />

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
              onClick={handleSkip}
              aria-label="Skip launch screen"
            >
              <span>Skip</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="launch-stage">
            {/* Floating Sindhu Logo Card with radiant halo */}
            <div className="launch-brand-wrap">
              <div className="launch-brand-halo" aria-hidden="true" />
              <div className="launch-brand-pill">
                <img
                  src="/images/sindhu-logo.png"
                  alt="Sindhu Electricals & Smart Home Solutions"
                  className="launch-brand-logo"
                />
              </div>
            </div>

            <div className="launch-eyebrow">
              <Zap size={13} className="launch-eyebrow-icon" />
              <span>{phase === 'ready' ? 'OFFICIAL GRAND LAUNCH' : 'LAUNCH COUNTDOWN'}</span>
              <Zap size={13} className="launch-eyebrow-icon" />
            </div>

            {phase === 'ready' ? (
              <div className="launch-ready-card">
                <h1 className="launch-ready-title">
                  Powering Tomorrow&apos;s Homes &amp; Businesses
                </h1>
                <p className="launch-ready-sub">
                  Press Launch to begin the 10-second grand unveiling of Sindhu Electricals &amp; Smart Home Solutions.
                </p>

                <button
                  type="button"
                  className="launch-start-btn"
                  onClick={handleLaunchClick}
                >
                  <span className="launch-start-btn-glow" aria-hidden="true" />
                  <Rocket size={20} className="launch-start-btn-icon" />
                  <span>LAUNCH WEBSITE</span>
                  <ArrowRight size={19} />
                </button>
              </div>
            ) : (
              <>
                {/* Luxury Dual-Ring Circular Power Chronometer */}
                <div className="launch-ring-wrap">
                  <span key={`rip-${pulseKey}`} className="launch-ripple" aria-hidden="true" />
                  <span key={`rip2-${pulseKey}`} className="launch-ripple ripple-delay" aria-hidden="true" />

                  <svg className="launch-ring-svg" viewBox="0 0 260 260" aria-hidden="true">
                    <defs>
                      <linearGradient id="sindhuLaunchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFCF25" />
                        <stop offset="52%" stopColor="#38BDF8" />
                        <stop offset="100%" stopColor="#EF4444" />
                      </linearGradient>
                    </defs>

                    {/* Outer rotating dashed orbit */}
                    <circle cx="130" cy="130" r="124" className="launch-ring-orbit" />

                    {/* 60 chronometer tick marks */}
                    {tickMarks.map((i) => {
                      const a = (i / 60) * Math.PI * 2;
                      const major = i % 5 === 0;
                      const r1 = major ? 90 : 94;
                      const r2 = 98;
                      return (
                        <line
                          key={i}
                          x1={130 + Math.cos(a) * r1}
                          y1={130 + Math.sin(a) * r1}
                          x2={130 + Math.cos(a) * r2}
                          y2={130 + Math.sin(a) * r2}
                          className={major ? 'launch-tick-major' : 'launch-tick-minor'}
                        />
                      );
                    })}

                    {/* Dark glass track */}
                    <circle cx="130" cy="130" r={RING_RADIUS} className="launch-ring-track" />

                    {/* Progress arc */}
                    <circle
                      cx="130"
                      cy="130"
                      r={RING_RADIUS}
                      className="launch-ring-progress"
                      stroke="url(#sindhuLaunchGrad)"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      strokeDashoffset={strokeDashoffset}
                    />

                    {/* Luminous orbital head bead */}
                    {progress > 0 && (
                      <circle
                        cx={beadX}
                        cy={beadY}
                        r={isFinal ? 7.5 : 6}
                        className="launch-ring-bead"
                      />
                    )}
                  </svg>

                  <div className="launch-center-core">
                    <span key={count} className={`launch-digit ${isFinal ? 'digit-hot' : ''}`}>
                      {count}
                    </span>
                  </div>
                </div>

                {/* Status caption & sleek voltage charge bar */}
                <div className="launch-status-block">
                  <div key={count} className="launch-status-text">
                    {STAGE_MESSAGES[count] || 'We Are Launching!'}
                  </div>

                  <div className="launch-voltage-wrap" aria-label={`Power charge ${powerPct}%`}>
                    <div className="launch-voltage-track">
                      <div className="launch-voltage-fill" style={{ width: `${powerPct}%` }} />
                    </div>
                    <div className="launch-voltage-meta">
                      <span>POWER CHARGE</span>
                      <strong>{powerPct}%</strong>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Non-blocking Party Popper Celebration Overlay directly over the open live website */}
      {phase === 'party' && (
        <div className="launch-party-layer" aria-hidden="true">
          <canvas ref={partyCanvasRef} className="launch-party-canvas" />
          <div className="launch-party-toast">
            <PartyPopper size={20} className="launch-party-toast-icon" />
            <span>Welcome! Sindhu Electricals is Now Live</span>
            <PartyPopper size={20} className="launch-party-toast-icon flip" />
          </div>
        </div>
      )}
    </>
  );
}
