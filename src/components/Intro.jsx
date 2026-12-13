import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { wedding } from '../data.js';
import { Bell, GoldDust, Petals } from './Motion.jsx';
import { Divider, MandalaCorner } from './Decor.jsx';

const ease = [0.65, 0, 0.35, 1];

export default function Intro({ guest, onOpen }) {
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);
  const d = new Date(wedding.start).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric' });

  const open = () => {
    if (opening) return;
    setOpening(true);
    onOpen();
    setTimeout(() => setGone(true), 1500);
  };

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          key="intro"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, background: 'radial-gradient(120% 80% at 50% 30%, #7a4a33 0%, #4a2a1c 55%, #2e180f 100%)', overflow: 'hidden' }}
        >
          <GoldDust count={34} />
          {opening && <Petals count={26} height={1000} seed={13} zIndex={70} />}

          <motion.div
            className="grain damask"
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={opening ? { opacity: 0, scale: 1.35, y: -20 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: opening ? 1.5 : 1.4, ease }}
            style={{ position: 'relative', width: '100%', maxWidth: 350, padding: '120px 34px 40px', textAlign: 'center', borderRadius: 6, boxShadow: '0 40px 80px rgba(0,0,0,.5)', overflow: 'hidden' }}
          >
            <MandalaCorner corner="tl" size={170} opacity={0.3} />
            <MandalaCorner corner="br" size={170} opacity={0.3} />
            <div style={{ position: 'absolute', inset: 8, border: '1px solid rgba(185,137,63,.45)', borderRadius: 3, pointerEvents: 'none' }} />
            <Bell side="left" top={0} delay={0.9} size={0.7} />
            <Bell side="right" top={0} delay={1.0} size={0.7} />

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.15, 1] }}
              transition={{ delay: 0.6, duration: 0.8 }}
              style={{ position: 'absolute', top: 40, left: '50%', marginLeft: -26, width: 52, height: 52, borderRadius: '50%', background: 'var(--brown)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 16px -6px rgba(61,33,22,.7)' }}
            >
              <motion.svg width="22" height="22" viewBox="0 0 24 24" fill="#fbeee0" animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}>
                <path d="M12 21s-7.5-4.6-9.5-9.1C1 8.4 3.2 5 6.6 5c2 0 3.4 1.1 5.4 3.1C14 6.1 15.4 5 17.4 5 20.8 5 23 8.4 21.5 11.9 19.5 16.4 12 21 12 21z" />
              </motion.svg>
            </motion.div>

            <motion.p className="names" style={{ fontSize: 52 }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1 }}>{wedding.first}</motion.p>
            <motion.p className="names" style={{ fontSize: 34, color: 'var(--gold)', margin: '12px 0' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>&amp;</motion.p>
            <motion.p className="names" style={{ fontSize: 52 }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 1 }}>{wedding.second}</motion.p>
            <div style={{ margin: '18px 0 10px' }}><Divider width={150} /></div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} style={{ font: '400 17px var(--serif)', color: 'var(--brown)' }}>{d}</motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.65 }} className="muted" style={{ marginTop: 8, fontSize: 15 }}>
              {guest ? <>Cordially invites <span style={{ fontFamily: 'var(--script)', fontSize: 26, color: 'var(--red)' }}>{guest}</span></> : 'Cordially invites you'}
            </motion.p>
            <motion.button
              type="button"
              className="btn"
              onClick={open}
              style={{ marginTop: 24 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, boxShadow: ['0 0 0 0 rgba(91,52,35,.45)', '0 0 0 14px rgba(91,52,35,0)'] }}
              transition={{ opacity: { delay: 1.9 }, y: { delay: 1.9 }, boxShadow: { duration: 2.8, repeat: Infinity, delay: 2.2, ease: 'easeOut' } }}
              whileTap={{ scale: 0.94 }}
            >
              Open
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}