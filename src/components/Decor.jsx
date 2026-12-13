import { motion } from 'framer-motion';

/* Fine gold mandala that sits in the corners of a section. */
export function MandalaCorner({ corner = 'tl', size = 150, opacity = 0.35 }) {
  const pos = {
    tl: { top: -size / 2, left: -size / 2 },
    tr: { top: -size / 2, right: -size / 2 },
    bl: { bottom: -size / 2, left: -size / 2 },
    br: { bottom: -size / 2, right: -size / 2 },
  }[corner];
  return (
    <motion.svg
      aria-hidden="true"
      width={size} height={size} viewBox="0 0 200 200"
      fill="none" stroke="#b9893f" strokeWidth="1"
      style={{ position: 'absolute', ...pos, opacity, pointerEvents: 'none' }}
      animate={{ rotate: corner === 'tl' || corner === 'br' ? 360 : -360 }}
      transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
    >
      <circle cx="100" cy="100" r="96" />
      <circle cx="100" cy="100" r="80" strokeDasharray="2 5" />
      <circle cx="100" cy="100" r="34" />
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 22.5} 100 100)`}>
          <path d="M100 66 C110 50 110 36 100 22 C90 36 90 50 100 66Z" />
          <circle cx="100" cy="14" r="3" />
        </g>
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <path key={`p${i}`} transform={`rotate(${i * 45 + 11} 100 100)`} d="M100 66 Q118 80 100 100 Q82 80 100 66Z" />
      ))}
    </motion.svg>
  );
}

/* Gold line divider with a small lotus. */
export function Divider({ width = 180 }) {
  return (
    <svg aria-hidden="true" width={width} height="22" viewBox="0 0 180 22" fill="none" stroke="#b9893f" strokeWidth="1.2" style={{ display: 'block', margin: '0 auto' }}>
      <motion.path d="M0 11 H68" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
      <motion.path d="M180 11 H112" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
      <path d="M90 3 C95 8 95 14 90 19 C85 14 85 8 90 3Z" fill="#e2c78e" />
      <path d="M90 11 C97 6 103 8 106 11 C101 15 95 15 90 11Z M90 11 C83 6 77 8 74 11 C79 15 85 15 90 11Z" />
    </svg>
  );
}

/* Day | big date | month and year, between thin lines. */
export function DateBlock({ date, light = false }) {
  const d = new Date(date);
  const opts = { timeZone: 'Asia/Kolkata' };
  const day = d.toLocaleDateString('en-IN', { ...opts, weekday: 'long' });
  const num = d.toLocaleDateString('en-IN', { ...opts, day: '2-digit' });
  const month = d.toLocaleDateString('en-IN', { ...opts, month: 'long' });
  const year = d.toLocaleDateString('en-IN', { ...opts, year: 'numeric' });
  const c = light ? 'var(--peach)' : 'var(--brown)';
  const line = light ? 'rgba(251,238,224,.4)' : 'rgba(91,52,35,.35)';
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 14, color: c }}>
      <span style={{ font: '400 13px var(--head)', letterSpacing: '.16em', textTransform: 'uppercase', textAlign: 'right', borderTop: `1px solid ${line}`, borderBottom: `1px solid ${line}`, padding: '8px 0' }}>{day}</span>
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 42, damping: 16 }}
        style={{ font: '400 54px/1 var(--serif)' }}
      >
        {num}
      </motion.span>
      <span style={{ font: '400 13px var(--head)', letterSpacing: '.16em', textTransform: 'uppercase', textAlign: 'left', borderTop: `1px solid ${line}`, borderBottom: `1px solid ${line}`, padding: '8px 0' }}>{month} {year}</span>
    </div>
  );
}

/*
  A line-art mandala that draws itself: rings first, then the petals one by one
  around the circle, then the inner lotus. Half of it sits off the page edge,
  so only a half-mandala shows on the left or right. After drawing it turns slowly.
*/
export function DrawnMandala({ side = 'left', top = 200, size = 230, opacity = 0.55, start = true, delay = 0 }) {
  const draw = (d, dur = 1.2) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: start ? { pathLength: 1, opacity: 1 } : {},
    transition: { pathLength: { duration: dur, delay: delay + d, ease: 'easeInOut' }, opacity: { duration: 0.2, delay: delay + d } },
  });
  const pos = side === 'left' ? { left: -size / 2 } : { right: -size / 2 };
  // only the half facing the page needs drawing order: start the petals on the visible side
  const startAngle = side === 'left' ? 0 : 180;
  return (
    <motion.svg
      aria-hidden="true"
      width={size} height={size} viewBox="0 0 200 200"
      fill="none" stroke="#b9893f" strokeWidth="0.9" strokeLinecap="round"
      style={{ position: 'absolute', top, ...pos, opacity, pointerEvents: 'none', zIndex: 0 }}
      animate={start ? { rotate: side === 'left' ? 360 : -360 } : {}}
      transition={{ duration: 160, repeat: Infinity, ease: 'linear', delay: delay + 5 }}
    >
      <motion.circle cx="100" cy="100" r="97" {...draw(0, 1.6)} />
      <motion.circle cx="100" cy="100" r="90" strokeDasharray="1.5 4.5" {...draw(0.3, 1.6)} />
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i} transform={`rotate(${startAngle + i * 22.5} 100 100)`}>
          <motion.path d="M100 70 C112 54 112 38 100 22 C88 38 88 54 100 70Z" {...draw(0.9 + i * 0.09, 0.9)} />
          <motion.path d="M100 62 C105 52 105 42 100 32" {...draw(1.3 + i * 0.09, 0.6)} />
          <motion.circle cx="100" cy="13" r="2.6" {...draw(1.6 + i * 0.09, 0.4)} />
        </g>
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <motion.path key={`p${i}`} transform={`rotate(${startAngle + i * 45 + 11.25} 100 100)`} d="M100 70 Q120 82 100 100 Q80 82 100 70Z" {...draw(2.6 + i * 0.1, 0.8)} />
      ))}
      <motion.circle cx="100" cy="100" r="34" {...draw(2.4, 1.2)} />
      <motion.circle cx="100" cy="100" r="12" {...draw(3.4, 0.8)} />
      <motion.circle cx="100" cy="100" r="4" fill="#b9893f" stroke="none" initial={{ scale: 0 }} animate={start ? { scale: 1 } : {}} transition={{ delay: delay + 3.8, type: 'spring', stiffness: 42, damping: 16 }} />
    </motion.svg>
  );
}