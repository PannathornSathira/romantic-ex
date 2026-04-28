import React from 'react';
import Hero from './components/Hero';
import TimeTogether from './components/TimeTogether';
import LoveTimeline from './components/LoveTimeline';
import Gallery from './components/Gallery';
import WishesWall from './components/WishesWall';
import { CONFIG } from './config';
import './App.css';

function App() {
  return (
    <div className="font-sarabun text-gray-800 bg-gradient-to-b from-primary-pink to-white min-h-screen antialiased overflow-x-hidden">
      <Hero />
      <TimeTogether />
      <LoveTimeline />
      <Gallery />
      <WishesWall />
      
      <footer className="py-8 text-center bg-white">
        <p className="font-dancing text-2xl text-accent-gold">
          {CONFIG.FOOTER.names}
        </p>
        <p className="font-sarabun text-sm text-gray-400 mt-2">
          &copy; {new Date().getFullYear()} Our Anniversary
        </p>
      </footer>
    </div>
  );
}

export default App;
