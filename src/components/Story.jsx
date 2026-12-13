import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { wedding } from '../data.js';
import { downloadIcs } from '../ics.js';
import { Bell, GoldDust, Petals, SOFT_EASE, soft, SplitText } from './Motion.jsx';
import { DateBlock, Divider, DrawnMandala, MandalaCorner } from './Decor.jsx';
import { Reveal } from './Reveal.jsx';
import garland from '../assets/garland.jpg';
import fire from '../assets/fire.jpg';
import thamboolam from '../assets/thamboolam.jpg';
import diya from '../assets/diya.jpg';
import temple from '../assets/g-temple.jpg';
import g2 from '../assets/g-garland2.jpg';
import petalsImg from '../assets/g-petals.jpg';
import rangoli from '../assets/g-rangoli.jpg';
import necklace from '../assets/g-necklace.jpg';
import sari from '../assets/g-sari.jpg';
import venueMap from '../assets/venue-map.jpg'; // Alkuti area, OpenStreetMap
import lake from '../assets/g-lake.jpg'; // venue background: draped lawn reception
import sCeremony from '../assets/s-ceremony.jpg';
import sLunch from '../assets/s-lunch.jpg';

const ease = [0.22, 1, 0.36, 1];

// Every image in src/assets, by path, so data.js can name optional photos.
const assetFiles = import.meta.glob('../assets/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });

/* ───────── Save the date ───────── */
export function SaveTheDate({ opened }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const STRIPS = 6;
  return (
    <header id="home" ref={ref} className="grain section center" style={{ paddingTop: 64, paddingBottom: 40, overflow: 'hidden' }}>
      <DrawnMandala side="left" top={200} size={130} opacity={0.6} start={opened} delay={0.4} />
      <DrawnMandala side="right" top={200} size={130} opacity={0.6} start={opened} delay={0.7} />
      {opened && <Petals count={14} height={1100} seed={5} />}
      <motion.p className="kicker" initial={{ opacity: 0, letterSpacing: '0.6em', textIndent: '0.6em' }} animate={opened ? { opacity: 1, letterSpacing: '0.2em', textIndent: '0.2em' } : {}} transition={{ duration: 1.4, delay: 0.3, ease }}>
        Save the date
      </motion.p>
      <h1 className="names" style={{ fontSize: 76, marginTop: 26, transform: 'translateX(-0.045em)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, lineHeight: 1.15 }}>
        <SplitText text={wedding.first} show={opened} delay={0.6} stagger={0.09} />
        <motion.span style={{ fontSize: 46, color: 'var(--gold)', display: 'inline-block', margin: '2px 0' }} initial={{ opacity: 0, scale: 0.6, rotate: -12 }} animate={opened ? { opacity: 1, scale: 1, rotate: 0 } : {}} transition={soft(1.2)}>&amp;</motion.span>
        <SplitText text={wedding.second} show={opened} delay={1.4} stagger={0.09} />
      </h1>

      {/* swaying garland strings framed by a wooden-toned arch, with bells */}
      <motion.div style={{ y: imgY, position: 'relative', margin: '36px auto 0', width: '100%', maxWidth: 330 }}>
        {opened && <Bell side="left" top={-6} delay={1.8} size={0.8} />}
        {opened && <Bell side="right" top={-6} delay={1.95} size={0.8} />}
        <motion.div
          initial={{ clipPath: 'inset(100% 0 0 0 round 165px 165px 12px 12px)' }}
          animate={opened ? { clipPath: 'inset(0% 0 0 0 round 165px 165px 12px 12px)' } : {}}
          transition={{ duration: 1.8, delay: 1.6, ease: [0.65, 0, 0.35, 1] }}
          style={{ position: 'relative', height: 400, display: 'flex', background: '#3d2116', border: '6px solid #8a5a3c', boxShadow: 'inset 0 0 0 2px #b9893f, 0 30px 50px -26px rgba(61,33,22,.8)' }}
        >
          {Array.from({ length: STRIPS }, (_, i) => (
            <motion.div key={i} style={{ position: 'relative', flex: 1, overflow: 'hidden', originX: 0.5, originY: 0 }}
              animate={{ rotate: [0.9, -0.9, 0.9] }} transition={{ duration: 4 + (i % 3) * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}>
              <img src={garland} alt="" style={{ position: 'absolute', top: 0, left: `${-i * 100}%`, width: `${STRIPS * 100}%`, maxWidth: 'none', height: 420, objectFit: 'cover', objectPosition: 'center top' }} />
            </motion.div>
          ))}
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(transparent 60%, rgba(61,33,22,.55))' }} />
        </motion.div>
      </motion.div>
    </header>
  );
}

/* ───────── Ceremony info ───────── */
export function Ceremony() {
  return (
    <section id="ceremony" className="grain section">
      <Reveal><h2 className="h-section center">Ceremony info</h2></Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 1px minmax(0, 1fr)', columnGap: 14, marginTop: 26 }}>
        {wedding.families.map((f, i) => (
          <motion.div key={f.role} initial={{ opacity: 0, x: i ? 20 : -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.9, ease }} style={{ gridColumn: i ? 3 : 1, gridRow: 1, textAlign: 'center' }}>
            <p style={{ font: '400 11px var(--head)', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--gold)' }}>{f.role}</p>
            <p className="muted" style={{ fontSize: 13, marginTop: 6 }}>{f.title}</p>
            {/* each full name stays on one line; the size eases down on narrow phones so it fits */}
            {f.names.map((n) => <p key={n} style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(12.5px, 3.75vw, 16px)', lineHeight: 1.5, color: 'var(--brown)', whiteSpace: 'nowrap' }}>{n}</p>)}
            {f.address && <p className="muted" style={{ fontSize: 13, marginTop: 8, lineHeight: 1.5 }}>{f.address}</p>}
          </motion.div>
        ))}
        <motion.span initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} style={{ gridColumn: 2, gridRow: 1, background: 'rgba(91,52,35,.35)', originY: 0 }} />
      </div>

      <div className="card center" style={{ marginTop: 40, padding: '36px 22px', position: 'relative', overflow: 'hidden' }}>
        <MandalaCorner corner="br" size={120} opacity={0.25} />
        <Reveal><p className="kicker" style={{ lineHeight: 1.7 }}>We joyfully announce<br />the wedding of our children</p></Reveal>
        <p className="names" style={{ fontSize: 52, marginTop: 22 }}><SplitText text={wedding.firstFull} inView stagger={0.04} /></p>
        <p className="names" style={{ fontSize: 34, color: 'var(--gold)', margin: '14px 0' }}>&amp;</p>
        <p className="names" style={{ fontSize: 52 }}><SplitText text={wedding.secondFull} inView stagger={0.04} delay={0.4} /></p>
        <div style={{ margin: '22px 0' }}><Divider /></div>
        <Reveal><p style={{ font: '400 22px var(--serif)', color: 'var(--brown)' }}>{wedding.ceremony.title}</p></Reveal>
        <Reveal><p className="muted" style={{ marginTop: 4 }}>{wedding.ceremony.venue}</p></Reveal>
        <Reveal><p className="kicker" style={{ marginTop: 18, color: 'var(--brown)' }}>At {wedding.ceremony.time}</p></Reveal>
        <div style={{ marginTop: 18 }}><DateBlock date={wedding.start} /></div>
      </div>
    </section>
  );
}

/* ───────── The two of us ───────── */
// Uses the photo named in data.js if it is in src/assets, otherwise a placeholder.
const personPhoto = (file) => (file ? assetFiles[`../assets/${file}`] : null);

function Portrait({ person, role, delay = 0 }) {
  const photo = personPhoto(person.photo);
  const arch = '140px 140px 6px 6px';
  return (
    <div className="center">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} style={{ width: 'min(250px, 72%)', margin: '0 auto' }}>
        <motion.div
          variants={{ hidden: { clipPath: 'inset(100% 0 0 0 round 140px 140px 6px 6px)' }, show: { clipPath: 'inset(0% 0 0 0 round 140px 140px 6px 6px)', transition: { duration: 1.3, delay, ease: [0.65, 0, 0.35, 1] } } }}
          style={{ aspectRatio: '4 / 5', borderRadius: arch, overflow: 'hidden', border: '1px solid rgba(185,137,63,.55)', boxShadow: '0 24px 40px -24px rgba(61,33,22,.55)', background: 'linear-gradient(#f8efe1, #efdfc6)', position: 'relative' }}
        >
          {photo ? (
            <motion.img src={photo} alt={`${person.name}, the ${role}`} variants={{ hidden: { scale: 1.15 }, show: { scale: 1, transition: { duration: 1.8, delay, ease: 'easeOut' } } }}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div aria-label={`Photo of ${person.name} coming soon`} role="img" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <MandalaCorner corner="br" size={150} opacity={0.18} />
              <MandalaCorner corner="tl" size={110} opacity={0.14} />
              <span className="names" style={{ fontSize: 110, color: 'var(--gold)', opacity: 0.75 }}>{person.name[0]}</span>
              <span style={{ font: '400 11px var(--head)', letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--gold-text)', marginTop: 6 }}>Photo coming soon</span>
            </div>
          )}
        </motion.div>
      </motion.div>
      <Reveal delay={0.2}><p className="kicker" style={{ marginTop: 20 }}>The {role}</p></Reveal>
      <Reveal delay={0.3}><p style={{ font: '400 30px var(--serif)', color: 'var(--wine)', marginTop: 6 }}>{person.name}</p></Reveal>
      <Reveal delay={0.4}><p style={{ fontStyle: 'italic', color: 'var(--gold-text)', marginTop: 6, maxWidth: 300, marginLeft: 'auto', marginRight: 'auto' }}>{person.line}</p></Reveal>
    </div>
  );
}

export function TwoOfUs() {
  const { couple } = wedding;
  return (
    <section id="couple" className="grain section center" style={{ paddingBottom: 28 }}>
      <Reveal><p className="kicker">The two of us</p></Reveal>
      <Reveal delay={0.1}><h2 style={{ font: '400 34px/1.2 var(--serif)', color: 'var(--wine)', marginTop: 10 }}>{wedding.first} &amp; {wedding.second}</h2></Reveal>
      <Reveal delay={0.2}><p className="muted" style={{ marginTop: 14, lineHeight: 1.75, maxWidth: 340, marginLeft: 'auto', marginRight: 'auto' }}>{couple.intro}</p></Reveal>
      <div style={{ margin: '26px 0 30px' }}><Divider width={120} /></div>
      <Portrait person={couple.bride} role="bride" />
      <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '28px 0' }}>
        <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} style={{ flex: 1, height: 1, background: 'rgba(185,137,63,.45)', originX: 1 }} />
        <motion.span initial={{ opacity: 0, scale: 0.6, rotate: -20 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={soft(0.3)}
          className="names" style={{ width: 38, height: 38, borderRadius: '50%', border: '1px solid rgba(185,137,63,.6)', display: 'grid', placeItems: 'center', fontSize: 22, color: 'var(--gold)', background: 'var(--cream)' }}>&amp;</motion.span>
        <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} style={{ flex: 1, height: 1, background: 'rgba(185,137,63,.45)', originX: 0 }} />
      </div>
      <Portrait person={couple.groom} role="groom" />
    </section>
  );
}

/* ───────── Photo gallery ───────── */
const photos = [
  { src: fire, alt: 'Hands joined before the sacred fire' },
  { src: g2, alt: 'Marigold and jasmine strings' },
  { src: thamboolam, alt: 'The ceremony plate' },
  { src: necklace, alt: 'Gold jewellery' },
  { src: rangoli, alt: 'A rangoli with a diya' },
  { src: sari, alt: 'Silk and gold embroidery' },
  { src: petalsImg, alt: 'Marigolds and rose petals' },
  { src: temple, alt: 'A Kerala temple' },
];

export function Gallery() {
  const [i, setI] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [paused, setPaused] = useState(false);
  const dragged = useRef(false);
  const n = photos.length;
  useEffect(() => {
    if (paused || lightbox) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % n), 3800);
    return () => clearInterval(t);
  }, [paused, lightbox, n]);
  const go = (d) => { setPaused(true); setI((x) => (x + d + n) % n); };
  // where a photo sits relative to the one in front: -1 left, 0 centre, 1 right…
  const offset = (k) => {
    let d = k - i;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  return (
    <section id="gallery" className="section center" style={{ overflow: 'hidden', paddingLeft: 0, paddingRight: 0, paddingTop: 28 }}>
      <Reveal><h2 className="h-section">Photo gallery</h2></Reveal>
      <Reveal><p className="muted" style={{ fontSize: 14, marginTop: 6 }}>Sample photos. Yours go here.</p></Reveal>

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.25}
        onDragStart={() => { setPaused(true); dragged.current = true; }}
        onDragEnd={(e, info) => {
          if (Math.abs(info.offset.x) > 30 || Math.abs(info.velocity.x) > 300) go(info.offset.x < 0 ? 1 : -1);
          setTimeout(() => { dragged.current = false; }, 80); // a swipe is not a tap
        }}
        style={{ position: 'relative', height: 440, marginTop: 28, perspective: 1200, touchAction: 'pan-y', cursor: 'grab' }}
      >
        {photos.map((p, k) => {
          const d = offset(k);
          const a = Math.abs(d);
          const visible = a <= 2;
          return (
            <motion.button
              key={p.alt}
              type="button"
              aria-label={d === 0 ? `Open photo ${k + 1}: ${p.alt}` : `Show photo ${k + 1}`}
              tabIndex={a <= 1 ? 0 : -1}
              onClick={() => { if (dragged.current) return; if (d === 0) setLightbox(true); else go(d); }}
              initial={false}
              animate={{
                x: `${d * 58}%`,
                scale: d === 0 ? 1 : 1 - a * 0.16,
                rotateY: d * -28,
                filter: `blur(${a * 5}px) brightness(${d === 0 ? 1 : 0.85})`,
                opacity: visible ? (d === 0 ? 1 : 0.8 - (a - 1) * 0.35) : 0,
              }}
              transition={{ type: 'spring', stiffness: 70, damping: 20 }}
              style={{
                position: 'absolute', top: 10, left: '50%', marginLeft: -130, width: 260, height: 400,
                padding: 0, border: 0, borderRadius: 22, overflow: 'hidden', background: '#3d2116',
                zIndex: 10 - a, pointerEvents: visible ? 'auto' : 'none', cursor: d === 0 ? 'zoom-in' : 'pointer',
                boxShadow: d === 0 ? '0 30px 50px -20px rgba(61,33,22,.7)' : '0 16px 30px -18px rgba(61,33,22,.5)',
              }}
            >
              <motion.img
                src={p.src}
                alt={p.alt}
                draggable={false}
                animate={{ scale: d === 0 ? [1.12, 1] : 1.12 }}
                transition={{ duration: d === 0 ? 4 : 0.6, ease: 'easeOut' }}
                style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
              />
              {d === 0 && (
                <motion.span
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '50px 16px 16px', background: 'linear-gradient(transparent, rgba(30,15,8,.7))', color: '#fff', textAlign: 'left', fontSize: 14 }}
                >
                  {p.alt}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </motion.div>

      <p style={{ font: '400 13px var(--head)', letterSpacing: '.14em', color: 'var(--ink-soft)', marginTop: 14 }}>{i + 1} / {n}</p>
      {!paused && (
        <motion.p aria-hidden="true" animate={{ x: [0, -6, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ fontSize: 13, color: 'var(--ink-soft)', marginTop: 4 }}>
          ‹ Swipe the photos ›
        </motion.p>
      )}

      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 80, background: 'rgba(20,10,5,.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
            <motion.img initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} src={photos[i].src} alt={photos[i].alt} style={{ maxHeight: '86vh', maxWidth: '100%', borderRadius: 12 }} />
            <button type="button" aria-label="Close photo" onClick={() => setLightbox(false)} style={{ position: 'absolute', top: 16, right: 16, width: 44, height: 44, borderRadius: '50%', border: 0, background: 'rgba(255,255,255,.15)', color: '#fff', fontSize: 22 }}>×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ───────── Wedding venue ───────── */
const mapsLinkFull = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(wedding.venue.mapsQuery)}`;

// Finds the resort photo named in data.js, if one was added to src/assets.
const venuePhoto = wedding.venue.photo ? assetFiles[`../assets/${wedding.venue.photo}`] : null;

export function WeddingVenue() {
  return (
    <section id="venue" className="section center" style={{ background: 'var(--brown-deep)', color: 'var(--peach)', overflow: 'hidden' }}>
      <motion.img src={lake} alt="" initial={{ scale: 1.2 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 4, ease: 'easeOut' }}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} />
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(rgba(61,33,22,.55), rgba(61,33,22,.25) 40%, rgba(61,33,22,.85))' }} />
      <GoldDust count={20} seed={8} />
      <div style={{ position: 'relative' }}>
        <Reveal><h2 className="h-section" style={{ color: 'var(--gold-soft)' }}>Wedding venue</h2></Reveal>
        <Reveal><p style={{ marginTop: 10, opacity: 0.85 }}>The wedding will take place at</p></Reveal>
        <p className="names" style={{ fontSize: 46, color: 'var(--peach)', marginTop: 10 }}><SplitText text={wedding.venue.name} inView stagger={0.04} /></p>
        <Reveal><p style={{ fontSize: 15, lineHeight: 1.6, marginTop: 8, opacity: 0.9 }}>{wedding.venue.lines.map((l) => <span key={l}>{l}<br /></span>)}</p></Reveal>
        {venuePhoto && (
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} style={{ marginTop: 22 }}>
            <motion.img src={venuePhoto} alt={wedding.venue.name}
              variants={{ hidden: { clipPath: 'inset(100% 0 0 0 round 140px 140px 16px 16px)' }, show: { clipPath: 'inset(0% 0 0 0 round 140px 140px 16px 16px)', transition: { duration: 1.4, ease: [0.65, 0, 0.35, 1] } } }}
              style={{ width: '100%', height: 260, objectFit: 'cover', border: '2px solid rgba(226,199,142,.6)', borderRadius: '140px 140px 16px 16px' }} />
          </motion.div>
        )}
        <div style={{ marginTop: 22 }}><DateBlock date={wedding.start} light /></div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 26 }}>
          {wedding.schedule.map((it, k) => (
            <motion.div key={it.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.15, duration: 0.8 }}
              style={{ flex: 1, padding: '16px 10px', border: '1px solid rgba(226,199,142,.35)', borderRadius: 14, background: 'rgba(61,33,22,.45)', backdropFilter: 'blur(4px)' }}>
              <p style={{ font: '400 22px var(--serif)', color: 'var(--gold-soft)' }}>{it.time} <span style={{ fontSize: 13, fontFamily: 'var(--head)' }}>{it.ampm}</span></p>
              <p style={{ fontSize: 14, marginTop: 4 }}>{it.title}</p>
            </motion.div>
          ))}
        </div>
        <motion.a href={mapsLinkFull} target="_blank" rel="noreferrer" aria-label={`Open ${wedding.venue.name} in Google Maps`}
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.9 }}
          style={{ display: 'block', marginTop: 22, height: 230, borderRadius: 18, overflow: 'hidden', border: '1px solid rgba(226,199,142,.5)', position: 'relative', boxShadow: '0 14px 30px rgba(0,0,0,.35)' }}>
          <motion.img src={venueMap} alt="" initial={{ scale: 1.25 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 2.4, ease: 'easeOut' }}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 48%, transparent 35%, rgba(61,33,22,.35))' }} />
          {/* pin at the centre of the map */}
          <div aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '48%' }}>
            {[0, 1].map((k) => (
              <motion.span key={k} animate={{ scale: [0.3, 2.4], opacity: [0.7, 0] }} transition={{ duration: 2.2, repeat: Infinity, delay: 1.2 + k * 1.1, ease: 'easeOut' }}
                style={{ position: 'absolute', left: -18, top: -9, width: 36, height: 18, borderRadius: '50%', border: '2px solid var(--wine)' }} />
            ))}
            <motion.svg width="34" height="44" viewBox="0 0 24 32" initial={{ y: -36, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}
              transition={soft(0.9)} style={{ position: 'absolute', left: -17, top: -44, filter: 'drop-shadow(0 4px 4px rgba(0,0,0,.4))' }}>
              <path d="M12 31C12 31 2 19 2 11a10 10 0 0 1 20 0c0 8-10 20-10 20z" fill="#8a1c24" stroke="#fbeee0" strokeWidth="1.4" />
              <circle cx="12" cy="11" r="4" fill="#fbeee0" />
            </motion.svg>
          </div>
          <span style={{ position: 'absolute', left: 12, bottom: 12, padding: '7px 12px', borderRadius: 999, background: 'rgba(251,238,224,.94)', color: 'var(--brown-deep)', font: '400 13px var(--head)', letterSpacing: '.04em' }}>
            {wedding.venue.name} · Tap to open
          </span>
          <span style={{ position: 'absolute', right: 8, top: 6, fontSize: 9, color: 'rgba(61,33,22,.75)' }}>© OpenStreetMap contributors</span>
        </motion.a>
        <a className="btn" href={mapsLinkFull} target="_blank" rel="noreferrer" style={{ marginTop: 16, background: 'var(--gold-soft)', color: 'var(--brown-deep)' }}>Get directions ↗</a>
      </div>
    </section>
  );
}

/* ───────── Countdown and calendar ───────── */
function Flip({ value, label }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div style={{ position: 'relative', width: '100%', height: 70, perspective: 400 }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: 12, background: 'linear-gradient(#fffaf3 50%, #f3e4d0 50%)', border: '1px solid rgba(185,137,63,.4)', boxShadow: '0 10px 20px -12px rgba(61,33,22,.6)' }} />
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span key={value} initial={{ rotateX: 90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} exit={{ rotateX: -90, opacity: 0 }} transition={{ duration: 0.45, ease }}
            style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', font: '400 34px var(--serif)', color: 'var(--brown)', transformOrigin: '50% 50%' }}>
            {value}
          </motion.span>
        </AnimatePresence>
        <span style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1, background: 'rgba(91,52,35,.15)' }} />
      </div>
      <span style={{ font: '400 12px var(--head)', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--ink-soft)' }}>{label}</span>
    </div>
  );
}

export function Countdown() {
  const target = new Date(wedding.start);
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  let s = Math.max(0, Math.floor((target - now) / 1000));
  const days = Math.floor(s / 86400); s -= days * 86400;
  const hours = Math.floor(s / 3600); s -= hours * 3600;
  const mins = Math.floor(s / 60); const secs = s - mins * 60;
  const p = (n) => String(n).padStart(2, '0');

  // month grid for the wedding month, in India time
  const ist = new Date(target.getTime() + 5.5 * 3600 * 1000);
  const y = ist.getUTCFullYear(); const m = ist.getUTCMonth(); const day = ist.getUTCDate();
  const first = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7;
  const total = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: total }, (_, k) => k + 1)];
  const monthName = ist.toLocaleDateString('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' });

  return (
    <section id="countdown" className="grain section center">
      <Reveal><h2 className="h-section">Countdown</h2></Reveal>
      <div role="timer" aria-label={`${days} days, ${hours} hours, ${mins} minutes to go`} style={{ display: 'flex', gap: 10, marginTop: 24 }}>
        <Flip value={String(days)} label="Days" />
        <Flip value={p(hours)} label="Hours" />
        <Flip value={p(mins)} label="Min" />
        <Flip value={p(secs)} label="Sec" />
      </div>

      <motion.div className="card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9, ease }} style={{ marginTop: 34, padding: '22px 18px' }}>
        <p style={{ font: '400 20px var(--serif)', color: 'var(--brown)' }}>{monthName}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0,1fr))', gap: 4, marginTop: 14, fontSize: 14 }}>
          {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((w) => <span key={w} style={{ font: '400 12px var(--head)', color: 'var(--gold)', padding: '4px 0' }}>{w}</span>)}
          {cells.map((c, k) => (
            <span key={k} style={{ position: 'relative', height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c === day ? '#fff' : 'var(--ink)' }}>
              {c === day && (
                <motion.svg aria-hidden="true" viewBox="0 0 24 24" width="40" height="40" style={{ position: 'absolute' }} animate={{ scale: [1, 1.07, 1] }} transition={{ duration: 2.8, ease: 'easeInOut', repeat: Infinity }}>
                  <path d="M12 21s-7.5-4.6-9.5-9.1C1 8.4 3.2 5 6.6 5c2 0 3.4 1.1 5.4 3.1C14 6.1 15.4 5 17.4 5 20.8 5 23 8.4 21.5 11.9 19.5 16.4 12 21 12 21z" fill="#8a1c24" />
                </motion.svg>
              )}
              <span style={{ position: 'relative', fontWeight: c === day ? 500 : 300 }}>{c ?? ''}</span>
            </span>
          ))}
        </div>
        <button type="button" className="btn btn-ghost" onClick={downloadIcs} style={{ marginTop: 18 }}>Add to calendar</button>
      </motion.div>
    </section>
  );
}

/* ───────── Dress code ───────── */
export function DressCode() {
  const dc = wedding.dressCode;
  return (
    <section className="grain section center">
      <Reveal><h2 className="h-section">Dress code</h2></Reveal>
      <Reveal><p className="names" style={{ fontSize: 46, marginTop: 14 }}>{dc.title}</p></Reveal>
      <Reveal><p className="muted" style={{ marginTop: 8, maxWidth: 340, marginInline: 'auto' }}>{dc.text}</p></Reveal>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 22 }}>
        {dc.swatches.map((c, k) => (
          <motion.span key={c} initial={{ opacity: 0, scale: 0.7, y: 14 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }} transition={soft(k * 0.12)}
            style={{ width: 44, height: 44, borderRadius: '50%', background: c, border: '3px solid #fffaf3', boxShadow: '0 6px 14px -6px rgba(61,33,22,.6)' }} />
        ))}
      </div>
    </section>
  );
}

/* ───────── Wedding day schedule ───────── */
function DayHeading() {
  const day = new Date(wedding.start).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long' });
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'center' }}>
      <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease }} style={{ flex: 1, maxWidth: 46, height: 1, background: 'var(--gold)', originX: 1 }} />
      <Reveal><p style={{ font: '400 15px var(--head)', letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--wine)' }}>{day}</p></Reveal>
      <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease }} style={{ flex: 1, maxWidth: 46, height: 1, background: 'var(--gold)', originX: 0 }} />
    </div>
  );
}

const cardShell = {
  position: 'relative',
  background: 'linear-gradient(160deg, #fff8ec 0%, #f8ead2 100%)',
  border: '1.5px solid #c9a24f',
  borderRadius: 22,
  boxShadow: '0 22px 40px -26px rgba(91,52,35,.65)',
};
const innerRule = { position: 'absolute', inset: 7, border: '1px solid rgba(201,162,79,.55)', borderRadius: 16, pointerEvents: 'none' };

function Time({ time, ampm, size = 30 }) {
  return (
    <p style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
      <span style={{ font: `400 ${size}px/1 var(--serif)`, color: 'var(--wine)' }}>{time}</span>
      <span style={{ font: '400 16px var(--head)', letterSpacing: '.14em', color: 'var(--wine)' }}>{ampm}</span>
    </p>
  );
}

function FeatureCard({ ev }) {
  return (
    <motion.article initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1, ease }} style={{ ...cardShell, overflow: 'hidden' }}>
      <div style={{ position: 'relative', height: 190, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(#000 55%, transparent)', maskImage: 'linear-gradient(#000 55%, transparent)' }}>
        <motion.img src={sCeremony} alt="Hands joined before the sacred fire" initial={{ scale: 1.2 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 3, ease: 'easeOut' }}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%' }} />
      </div>
      <Petals count={6} height={260} seed={77} />
      <div style={{ position: 'relative', padding: '0 24px 26px', marginTop: -26, zIndex: 4 }}>
        <motion.p initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
          style={{ display: 'flex', alignItems: 'center', gap: 10, font: '400 14px var(--head)', letterSpacing: '.24em', textTransform: 'uppercase', color: 'var(--gold-text)' }}>
          <span style={{ width: 18, height: 1, background: 'currentColor' }} />{ev.label}
        </motion.p>
        <h3 style={{ font: '400 36px/1.1 var(--serif)', color: 'var(--wine)', marginTop: 12 }}><SplitText text={ev.title} inView stagger={0.04} /></h3>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }} style={{ marginTop: 18, paddingLeft: 20 }}><Time time={ev.time} ampm={ev.ampm} /></motion.div>
        <Reveal><p style={{ marginTop: 18, fontSize: 14.5, lineHeight: 1.7, color: 'var(--gold-text)' }}>{ev.text}</p></Reveal>
      </div>
      <span style={innerRule} />
    </motion.article>
  );
}

function CompactCard({ ev }) {
  return (
    <motion.article initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1, ease }} style={{ ...cardShell, padding: '26px 22px 0', overflow: 'hidden' }}>
      <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
        <motion.div initial={{ opacity: 0, scale: 0.6, rotate: -20 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={soft(0.2)}
          style={{ flex: 'none', width: 90, height: 90, borderRadius: '50%', padding: 6, border: '1px solid rgba(201,162,79,.7)', background: 'radial-gradient(circle, #fffaf0, #f6e6c9)' }}>
          <img src={sLunch} alt="Appetizers in glass cups at a wedding reception" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
        </motion.div>
        <div>
          <Reveal><p style={{ font: '400 14px var(--head)', letterSpacing: '.24em', textTransform: 'uppercase', color: 'var(--gold-text)' }}>{ev.label}</p></Reveal>
          <h3 style={{ font: '400 27px/1.15 var(--serif)', color: 'var(--wine)', marginTop: 6 }}><SplitText text={ev.title} inView stagger={0.04} /></h3>
          <Reveal><p style={{ marginTop: 10, fontSize: 14, lineHeight: 1.65, color: 'var(--gold-text)' }}>{ev.text}</p></Reveal>
        </div>
      </div>
      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }} style={{ height: 1, background: 'rgba(201,162,79,.5)', marginTop: 20 }} />
      <div style={{ display: 'flex', justifyContent: 'center', padding: '16px 0 20px' }}><Time time={ev.time} ampm={ev.ampm} size={24} /></div>
      <span style={innerRule} />
    </motion.article>
  );
}

export function Schedule() {
  return (
    <section id="schedule" className="section grain" style={{ paddingBottom: 36 }}>
      <MandalaCorner corner="tr" size={140} opacity={0.2} />
      <Reveal><h2 className="h-section center" style={{ marginBottom: 22 }}>Wedding day schedule</h2></Reveal>
      <DayHeading />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 24 }}>
        {wedding.schedule.map((ev) => (ev.style === 'feature' ? <FeatureCard key={ev.title} ev={ev} /> : <CompactCard key={ev.title} ev={ev} />))}
      </div>
    </section>
  );
}

/* ───────── Gift box ───────── */
export function GiftBox() {
  const [open, setOpen] = useState(false);
  return (
    <section className="section center" style={{ overflow: 'hidden', paddingTop: 16 }}>
      <Reveal><h2 className="h-section">Gift box</h2></Reveal>
      <div style={{ position: 'relative', height: 260, marginTop: 18 }}>
        {open && <Petals count={18} height={300} seed={31} />}
        {open && Array.from({ length: 10 }, (_, k) => (
          <motion.span key={k} aria-hidden="true" initial={{ x: 0, y: 0, opacity: 1, scale: 0 }} animate={{ x: Math.cos(k * 0.63) * 120, y: -60 - Math.sin(k * 0.63) * 80, opacity: 0, scale: 1.4 }} transition={{ duration: 1.4, ease: 'easeOut' }}
            style={{ position: 'absolute', left: '50%', bottom: 120, color: '#e2c78e', fontSize: 18 }}>✦</motion.span>
        ))}
        <motion.button
          type="button"
          aria-label={open ? 'Gift box opened' : 'Open gift box'}
          aria-expanded={open}
          onClick={() => setOpen(true)}
          animate={open ? { y: 30, rotate: 0 } : { rotate: [0, -2.5, 2.5, 0] }}
          transition={open ? { duration: 1.4, ease: SOFT_EASE } : { duration: 3.2, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
          style={{ position: 'absolute', left: '50%', bottom: 10, marginLeft: -80, width: 160, height: 170, border: 0, padding: 0, background: 'none', cursor: open ? 'default' : 'pointer' }}
        >
          <svg viewBox="0 0 160 170" width="160" height="170" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
            <defs>
              <linearGradient id="boxg" x1="0" x2="1"><stop offset="0" stopColor="#7a1a22" /><stop offset=".5" stopColor="#a52a33" /><stop offset="1" stopColor="#6d141b" /></linearGradient>
              <linearGradient id="ribbon" x1="0" x2="1"><stop offset="0" stopColor="#b9893f" /><stop offset=".5" stopColor="#f2d58a" /><stop offset="1" stopColor="#a8772d" /></linearGradient>
            </defs>
            <rect x="20" y="70" width="120" height="98" rx="6" fill="url(#boxg)" />
            <rect x="72" y="70" width="16" height="98" fill="url(#ribbon)" />
            {open && <ellipse cx="80" cy="72" rx="56" ry="8" fill="#3d0a10" />}
          </svg>
          <motion.svg viewBox="0 0 160 170" width="160" height="170"
            animate={open ? { y: -100, x: -26, rotate: -20 } : { y: 0, x: 0, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 30, damping: 12 }}
            style={{ position: 'absolute', inset: 0, overflow: 'visible', originX: 0.1, originY: 0.4 }}>
            <rect x="12" y="50" width="136" height="26" rx="5" fill="url(#boxg)" />
            <rect x="72" y="50" width="16" height="26" fill="url(#ribbon)" />
            <path d="M80 50 C60 20 40 30 52 46 Z M80 50 C100 20 120 30 108 46 Z" fill="url(#ribbon)" />
          </motion.svg>
        </motion.button>
        {!open && <motion.p className="muted" aria-hidden="true" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} style={{ position: 'absolute', left: 0, right: 0, top: 10, fontSize: 14, pointerEvents: 'none' }}>Tap to open ✦</motion.p>}
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={soft(0.5)}
              className="card" style={{ position: 'absolute', left: 20, right: 20, top: 0, padding: '18px 16px' }} role="status">
              <p className="names" style={{ fontSize: 36 }}>Blessings only</p>
              <p className="muted" style={{ fontSize: 14, marginTop: 4 }}>Your presence is the best gift we could ask for.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ───────── Footer ───────── */
export function Footer() {
  return (
    <footer style={{ position: 'relative', background: 'var(--brown-deep)', color: 'var(--peach)', textAlign: 'center', padding: '60px 26px 96px', overflow: 'hidden' }}>
      <img src={diya} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }} />
      <GoldDust count={22} seed={12} />
      <div style={{ position: 'relative' }}>
        <Reveal><p style={{ font: '400 20px/1.5 var(--serif)', maxWidth: 320, margin: '0 auto' }}>Your presence would be the greatest gift we could receive.</p></Reveal>
        <p className="kicker" style={{ color: 'var(--gold-soft)', marginTop: 22 }}>{wedding.hashtag}</p>
        <p style={{ fontSize: 14, marginTop: 20, opacity: 0.8 }}>
          Questions? Call {wedding.contact.name} on <a href={`tel:${wedding.contact.phone.replace(/\s/g, '')}`} style={{ color: 'var(--gold-soft)' }}>{wedding.contact.phone}</a>
        </p>
      </div>
    </footer>
  );
}