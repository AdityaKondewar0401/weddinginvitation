import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import App from './App.jsx';
import './fonts.css';
import './styles.css';

// Always open at the top (the Save the date screen), even after a reload,
// instead of the browser jumping back to where the guest last scrolled.
if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Honours the phone's "reduce motion" setting; anything without its own timing glides in softly */}
    <MotionConfig reducedMotion="user" transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}>
      <App />
    </MotionConfig>
  </React.StrictMode>
);