import { motion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import Intro from './components/Intro.jsx';
import Music from './components/Music.jsx';
import Rsvp from './components/Rsvp.jsx';
import { Ceremony, Countdown, DressCode, Footer, Gallery, GiftBox, SaveTheDate, Schedule, TwoOfUs, WeddingVenue } from './components/Story.jsx';

export default function App() {
  const [opened, setOpened] = useState(false);
  const guest = useMemo(() => {
    const to = new URLSearchParams(window.location.search).get('to');
    return to ? to.trim().slice(0, 40) : '';
  }, []);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    document.body.classList.toggle('locked', !opened);
    // the invitation always begins at the Save the date screen
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [opened]);

  return (
    <>
      <Intro guest={guest} onOpen={() => setOpened(true)} />
      <Music autoStart={opened} />
      <motion.div aria-hidden="true" style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 3, zIndex: 40, originX: 0, scaleX: progress, background: 'linear-gradient(90deg, #e8901c, #b9893f, #8a1c24)' }} />
      <main className="page">
        <SaveTheDate opened={opened} />
        <Ceremony />
        <TwoOfUs />
        <Gallery />
        <WeddingVenue />
        <Countdown />
        <Rsvp guest={guest} />
        <DressCode />
        <Schedule />
        <GiftBox />
        <Footer />
      </main>
    </>
  );
}