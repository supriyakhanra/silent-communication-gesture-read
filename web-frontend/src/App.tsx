import React from 'react';
import { NavLink, Link, Outlet } from 'react-router-dom';
import './App.css';

const TABS = [
  { id: 'image', label: 'Image',  icon: '🖼️', path: '/image' },
  { id: 'video', label: 'Video',  icon: '🎬', path: '/video' },
  { id: 'live',  label: 'Live',   icon: '📸', path: '/live' },
];

const App: React.FC = () => {
  return (
    <>
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="app-header">
        <div className="header-inner">
          <Link to="/" className="logo" style={{ textDecoration: 'none' }}>
            <span className="logo-icon">🤟</span>
            <div>
              <h1 className="logo-title">Silent<span>Speak</span></h1>
              <p className="logo-tagline">Gesture · Recognition · AI</p>
            </div>
          </Link>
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
        {TABS.map(({ id, label, icon, path }) => (
          <NavLink
            key={id}
            to={path}
            role="tab"
            className={({ isActive }) => `tab-btn ${isActive ? 'active' : ''}`}
            id={`tab-${id}`}
          >
            <span>{icon}</span> {label}
          </NavLink>
        ))}
      </nav>

      {/* ── Content ────────────────────────────────────────────────────── */}
      <main className="main-content">
        <Outlet />
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="app-footer">
        <p>Final Year Project · Gesture-to-Text · Built with FastAPI + React</p>
      </footer>
    </>
  );
};

export default App;
