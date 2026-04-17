import React from 'react';
import { useNavigate } from 'react-router-dom';

const features = [
  {
    id: 'image',
    title: 'Image Prediction',
    icon: '🖼️',
    description: 'Upload a single JPEG or PNG image to instantly detect and translate the hand gesture into text.',
    path: '/image',
    color: 'var(--accent)',
  },
  {
    id: 'video',
    title: 'Video Analysis',
    icon: '🎬',
    description: 'Upload a video clip. The system samples frames and determines the dominant gesture via majority vote.',
    path: '/video',
    color: 'var(--success)',
  },
  {
    id: 'live',
    title: 'Live Webcam Stream',
    icon: '📸',
    description: 'Connect your webcam for real-time, low-latency gesture recognition powered by WebSocket streaming.',
    path: '/live',
    color: 'var(--accent-2)',
  },
];

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="features-grid">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="feature-card card"
            onClick={() => navigate(feature.path)}
          >
            <div className="feature-icon" style={{ textShadow: `0 0 20px ${feature.color}66` }}>
              {feature.icon}
            </div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-desc">{feature.description}</p>
            <button className="btn btn-ghost feature-btn">
              Try {feature.title.split(' ')[0]} →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
