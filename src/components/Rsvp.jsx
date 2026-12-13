import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { wedding } from '../data.js';
import { Petals } from './Motion.jsx';
import { Reveal } from './Reveal.jsx';

const KEY = 'wedding-rsvp';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; } };

export default function Rsvp({ guest }) {
  const saved = load();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(saved?.name || guest || '');
  const [coming, setComing] = useState(saved?.coming ?? true);
  const [count, setCount] = useState(saved?.count || 1);
  const [tried, setTried] = useState(false);
  const [reply, setReply] = useState(saved);

  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (!name.trim()) return;
    const r = { name: name.trim(), coming, count };
    try { localStorage.setItem(KEY, JSON.stringify(r)); } catch { /* private mode */ }
    // To collect replies, send `r` to a Google Form, Sheet or your own backend here.
    setReply(r);
    setOpen(false);
  };

  // first name only, with a capital first letter even if the guest typed it in lower case
  const first = reply?.name.trim().split(/\s+/)[0].replace(/^./, (c) => c.toUpperCase());

  return (
    <section id="rsvp" className="section center" style={{ background: 'var(--brown)', color: 'var(--peach)', overflow: 'hidden' }}>
      {reply?.coming && <Petals count={12} height={500} seed={41} />}
      <Reveal><h2 className="h-section" style={{ color: 'var(--gold-soft)' }}>Confirm attendance</h2></Reveal>
      <Reveal><p style={{ marginTop: 10, opacity: 0.85 }}>Kindly reply by {wedding.rsvpBy}.</p></Reveal>
      <AnimatePresence mode="wait">
        {reply ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 42, damping: 16 }} style={{ marginTop: 22 }} role="status">
            <p className="names" style={{ fontSize: 46, color: 'var(--gold-soft)' }}>Thank you, {first}!</p>
            <p style={{ opacity: 0.85 }}>{reply.coming ? `See you there${reply.count > 1 ? `, all ${reply.count} of you` : ''}.` : 'We will miss you, and we are grateful for your blessings.'}</p>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(true)} style={{ marginTop: 18, color: 'var(--peach)', borderColor: 'var(--gold-soft)' }}>Change reply</button>
          </motion.div>
        ) : (
          <motion.button key="ask" type="button" className="btn" onClick={() => setOpen(true)} whileTap={{ scale: 0.95 }}
            animate={{ boxShadow: ['0 0 0 0 rgba(226,199,142,.5)', '0 0 0 16px rgba(226,199,142,0)'] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
            style={{ marginTop: 22, background: 'var(--gold-soft)', color: 'var(--brown-deep)' }}>
            Confirm attendance
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 80, background: 'rgba(30,15,8,.6)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
            <motion.form
              onSubmit={submit}
              noValidate
              onClick={(e) => e.stopPropagation()}
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 110, damping: 24 }}
              className="grain"
              style={{ width: '100%', maxWidth: 480, background: 'var(--peach)', color: 'var(--ink)', borderRadius: '22px 22px 0 0', padding: '14px 24px 30px', display: 'flex', flexDirection: 'column', gap: 18, textAlign: 'left' }}
              aria-label="Confirm attendance"
            >
              <span aria-hidden="true" style={{ alignSelf: 'center', width: 44, height: 4, borderRadius: 2, background: 'rgba(91,52,35,.25)' }} />
              <p className="h-section center" style={{ fontSize: 22 }}>Will you join us?</p>
              <label className="field">Your name
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={tried && !name.trim()} />
                {tried && !name.trim() && <em style={{ color: '#9b1c1c', fontSize: 13 }}>Please write your name.</em>}
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 10 }}>
                {[[true, 'Joyfully yes'], [false, 'Sadly no']].map(([v, l]) => (
                  <button key={l} type="button" aria-pressed={coming === v} onClick={() => setComing(v)}
                    style={{ minHeight: 50, borderRadius: 14, border: `1px solid ${coming === v ? 'var(--brown)' : '#dcc4a4'}`, background: coming === v ? 'var(--brown)' : '#fffdf9', color: coming === v ? 'var(--peach)' : 'var(--ink)', cursor: 'pointer' }}>
                    {l}
                  </button>
                ))}
              </div>
              {coming && (
                <div className="field">Number of guests
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #dcc4a4', borderRadius: 12, background: '#fffdf9' }}>
                    <button type="button" aria-label="Fewer guests" onClick={() => setCount((c) => Math.max(1, c - 1))} style={{ width: 48, height: 48, border: 0, background: 'none', fontSize: 22, color: 'var(--brown)', cursor: 'pointer' }}>−</button>
                    <span aria-live="polite" style={{ font: '400 20px var(--serif)', color: 'var(--ink)' }}>{count}</span>
                    <button type="button" aria-label="More guests" onClick={() => setCount((c) => Math.min(12, c + 1))} style={{ width: 48, height: 48, border: 0, background: 'none', fontSize: 22, color: 'var(--brown)', cursor: 'pointer' }}>+</button>
                  </div>
                </div>
              )}
              <button type="submit" className="btn" style={{ width: '100%' }}>Send reply</button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}