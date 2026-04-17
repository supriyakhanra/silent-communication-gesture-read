import React, { useState } from 'react';
import ImageUpload from './components/ImageUpload';
import VideoUpload from './components/VideoUpload';
import LiveWebcam from './components/LiveWebcam';
import './App.css';

type Tab = 'image' | 'video' | 'live';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'image', label: 'Image',  icon: '🖼️' },
  { id: 'video', label: 'Video',  icon: '🎬' },
  { id: 'live',  label: 'Live',   icon: '📸' },
];

const App: React.FC = () => {
  const [tab, setTab] = useState<Tab>('image');

  return (
    <>
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">🤟</span>
            <div>
              <h1 className="logo-title">Silent<span>Speak</span></h1>
              <p className="logo-tagline">Gesture · Recognition · AI</p>
            </div>
          </div>
          <span className="header-badge">Beta v0.1</span>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="hero">
        <p className="hero-text">
          Translate hand gestures into text using real-time computer vision.
          Upload an image, a video, or stream live from your webcam.
        </p>
      </section>

      {/* ── Tabs ───────────────────────────────────────────────────────── */}
      <nav className="tab-bar" role="tablist">
        {TABS.map(({ id, label, icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            className={`tab-btn ${tab === id ? 'active' : ''}`}
            onClick={() => setTab(id)}
            id={`tab-${id}`}
          >
            <span>{icon}</span> {label}
          </button>
        ))}
      </nav>

      {/* ── Content ────────────────────────────────────────────────────── */}
      <main className="main-content">
        {tab === 'image' && <ImageUpload />}
        {tab === 'video' && <VideoUpload />}
        {tab === 'live'  && <LiveWebcam />}
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="app-footer">
        <p>Final Year Project · Gesture-to-Text · Built with FastAPI + React</p>
      </footer>
    </>
  );
};

export default App;
