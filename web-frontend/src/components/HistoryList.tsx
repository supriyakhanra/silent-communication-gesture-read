import React, { useEffect, useRef } from 'react';
import { type HistoryItem } from '../hooks/usePredictionHistory';
import { Trash2, MessageSquare, Image as ImageIcon, Film, Radio } from 'lucide-react';

interface HistoryListProps {
  history: HistoryItem[];
  clearHistory: () => void;
}

const HistoryList: React.FC<HistoryListProps> = ({ history, clearHistory }) => {
  const listRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new history is added
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [history]);

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case 'image': return <ImageIcon size={14} />;
      case 'video': return <Film size={14} />;
      case 'live': return <Radio size={14} />;
      default: return null;
    }
  };

  const formatTime = (ts: number) => {
    const date = new Date(ts);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontWeight: 600 }}>
          <MessageSquare size={18} />
          <span>Translation History</span>
        </div>
        {history.length > 0 && (
          <button className="clear-history-btn" onClick={clearHistory} title="Clear History">
            <Trash2 size={16} />
          </button>
        )}
      </div>

      <div className="chat-messages" ref={listRef}>
        {history.length === 0 ? (
          <div className="empty-chat">
            <p>No gestures translated yet.</p>
            <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>Upload media or start the webcam to begin.</p>
          </div>
        ) : (
          history.map((item) => (
            <div key={item.id} className="chat-bubble-wrapper">
              <div className="chat-bubble">
                <div className="chat-bubble-header">
                  <span className="chat-mode">{getModeIcon(item.mode)} {item.mode}</span>
                  <span className="chat-time">{formatTime(item.timestamp)}</span>
                </div>
                <div className="chat-text">
                  {item.prediction}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryList;
