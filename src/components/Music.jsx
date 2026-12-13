import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { wedding } from '../data.js';

/* A soft tanpura-like drone (Sa, Pa, Sa, upper Sa), made live in the browser,
   so the site needs no audio file. */
function startDrone() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  const ctx = new Ctx();
  const master = ctx.createGain();
  master.gain.value = 0;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 1400;
  master.connect(filter).connect(ctx.destination);
  master.gain.linearRampToValueAtTime(0.11, ctx.currentTime + 2.5);

  const sa = 138.6; // C#3
  const notes = [sa * 1.5 / 2, sa, sa, sa / 2];
  let step = 0;
  const pluck = () => {
    const f = notes[step % notes.length];
    step += 1;
    const t = ctx.currentTime;
    [1, 2, 3, 4, 5].forEach((h, k) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = k ? 'sine' : 'triangle';
      o.frequency.value = f * h;
      o.detune.value = (Math.random() - 0.5) * 6;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.5 / (h * 1.4), t + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 4.2);
      o.connect(g).connect(master);
      o.start(t);
      o.stop(t + 4.4);
    });
  };
  pluck();
  const timer = setInterval(pluck, 1100);
  return {
    stop() {
      clearInterval(timer);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
      setTimeout(() => ctx.close(), 800);
    },
    pause() { ctx.suspend(); },
    resume() { ctx.resume(); },
    kill() { clearInterval(timer); ctx.close(); },
  };
}

/* Plays the couple's chosen song from public/music, looping between start and end.
   Falls back to the drone if the file can't be played. */
function startSong() {
  const m = wedding.music;
  if (!m?.file) return Promise.reject(new Error('no song'));
  const audio = new Audio(m.file);
  audio.preload = 'auto';
  audio.volume = 0;
  audio.currentTime = m.start || 0;
  const onTime = () => {
    if (m.end && audio.currentTime >= m.end) audio.currentTime = m.start || 0;
  };
  audio.addEventListener('timeupdate', onTime);
  audio.addEventListener('ended', () => { audio.currentTime = m.start || 0; audio.play().catch(() => {}); });
  return audio.play().then(() => {
    // gentle fade in
    let v = 0;
    const fade = setInterval(() => { v = Math.min(0.8, v + 0.05); audio.volume = v; if (v >= 0.8) clearInterval(fade); }, 120);
    return {
      stop() {
        clearInterval(fade);
        let w = audio.volume;
        const out = setInterval(() => { w = Math.max(0, w - 0.08); audio.volume = w; if (w <= 0) { clearInterval(out); audio.pause(); } }, 60);
      },
      pause() { clearInterval(fade); audio.pause(); },
      resume() { audio.volume = 0.8; audio.play().catch(() => {}); },
      kill() { clearInterval(fade); audio.pause(); audio.src = ''; },
    };
  });
}

function startMusic() {
  return startSong().catch(() => startDrone());
}

export default function Music({ autoStart }) {
  const [on, setOn] = useState(false);
  const drone = useRef(null);

  useEffect(() => {
    if (autoStart && !drone.current) {
      drone.current = 'starting';
      startMusic().then((h) => { drone.current = h; setOn(!!h); });
    }
  }, [autoStart]);
  useEffect(() => () => drone.current?.stop?.(), []);

  // The song stops when the guest leaves: closing the tab, switching to another
  // tab or app, or locking the phone. If it was playing, it carries on when they come back.
  const pausedByLeaving = useRef(false);
  useEffect(() => {
    const onVisibility = () => {
      const h = drone.current;
      if (!h || typeof h !== 'object') return;
      if (document.hidden) {
        if (on) { h.pause?.(); pausedByLeaving.current = true; }
      } else if (pausedByLeaving.current) {
        pausedByLeaving.current = false;
        h.resume?.();
      }
    };
    const onLeave = () => { drone.current?.kill?.(); };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onLeave);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onLeave);
    };
  }, [on]);

  const toggle = () => {
    if (on) { drone.current?.stop?.(); drone.current = null; setOn(false); }
    else { startMusic().then((h) => { drone.current = h; setOn(!!h); }); }
  };

  return (
    <AnimatePresence>
      {autoStart && (
        <motion.button
          type="button"
          onClick={toggle}
          aria-label={on ? 'Turn music off' : 'Turn music on'}
          aria-pressed={on}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.6, type: 'spring', stiffness: 42, damping: 16 }}
          style={{ position: 'fixed', right: 'max(16px, calc(50vw - 224px))', bottom: 20, zIndex: 50, width: 52, height: 52, borderRadius: '50%', border: '1px solid rgba(226,199,142,.6)', background: 'var(--brown)', boxShadow: '0 10px 20px -8px rgba(0,0,0,.5)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 3, padding: '0 0 17px', cursor: 'pointer' }}
        >
          {[0.5, 0.9, 0.65, 1].map((h, k) => (
            <motion.span key={k} style={{ width: 3, borderRadius: 2, background: 'var(--gold-soft)', height: 18, originY: 1 }}
              animate={on ? { scaleY: [h * 0.4, h, h * 0.3, h * 0.8] } : { scaleY: 0.25 }}
              transition={on ? { duration: 0.9 + k * 0.15, repeat: Infinity, repeatType: 'mirror' } : { duration: 0.3 }} />
          ))}
        </motion.button>
      )}
    </AnimatePresence>
  );
}