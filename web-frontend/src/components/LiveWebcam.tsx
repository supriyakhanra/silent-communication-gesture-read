import React, { useRef, useState, useEffect, useCallback } from 'react';

const WS_URL = 'ws://localhost:8000/ws/live';
const FRAME_INTERVAL_MS = 200; // send a frame every 200 ms

const LiveWebcam: React.FC = () => {
  const videoRef  = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wsRef     = useRef<WebSocket | null>(null);
  const timerRef  = useRef<ReturnType<typeof setInterval> | null>(null);

  const [active, setActive]         = useState(false);
  const [prediction, setPrediction] = useState<string>('—');
  const [status, setStatus]         = useState<'idle' | 'connecting' | 'live' | 'error'>('idle');
  const [errMsg, setErrMsg]         = useState<string | null>(null);
  const [history, setHistory]       = useState<string[]>([]);

  // -----------------------------------------------------------------------
  // Send one canvas frame over the WebSocket
  // -----------------------------------------------------------------------
  const sendFrame = useCallback(() => {
    const video  = videoRef.current;
    const canvas = canvasRef.current;
    const ws     = wsRef.current;

    if (!video || !canvas || !ws || ws.readyState !== WebSocket.OPEN) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width  = video.videoWidth  || 320;
    canvas.height = video.videoHeight || 240;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // toDataURL returns "data:image/jpeg;base64,…" — backend strips the prefix
    const b64 = canvas.toDataURL('image/jpeg', 0.7);
    ws.send(b64);
  }, []);

  // -----------------------------------------------------------------------
  // Start webcam + WebSocket
  // -----------------------------------------------------------------------
  const start = useCallback(async () => {
    setErrMsg(null);
    setStatus('connecting');
    setPrediction('—');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      const ws = new WebSocket(WS_URL);
      wsRef.current = ws;

      ws.onopen = () => {
        setStatus('live');
        setActive(true);
        timerRef.current = setInterval(sendFrame, FRAME_INTERVAL_MS);
      };

      ws.onmessage = (evt) => {
        const text = evt.data as string;
        setPrediction(text);
        if (!text.startsWith('Error')) {
          setHistory((prev) => [text, ...prev].slice(0, 10));
        }
      };

      ws.onerror = () => {
        setStatus('error');
        setErrMsg('WebSocket connection failed — is the backend running?');
      };

      ws.onclose = () => {
        if (timerRef.current) clearInterval(timerRef.current);
        setStatus('idle');
        setActive(false);
      };
    } catch (err) {
      setStatus('error');
      setErrMsg(err instanceof Error ? err.message : 'Camera access denied');
    }
  }, [sendFrame]);

  // -----------------------------------------------------------------------
  // Stop webcam + WebSocket
  // -----------------------------------------------------------------------
  const stop = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);

    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }

    if (videoRef.current?.srcObject) {
      (videoRef.current.srcObject as MediaStream)
        .getTracks()
        .forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }

    setActive(false);
    setStatus('idle');
    setPrediction('—');
  }, []);

  // Cleanup on unmount
  useEffect(() => () => stop(), [stop]);

  const statusLabel: Record<typeof status, string> = {
    idle:       'Idle',
    connecting: 'Connecting…',
    live:       '● Live',
    error:      'Error',
  };

  return (
    <div className="card webcam-card">
      <div className="card-header">
        <span className="card-icon">📸</span>
        <h2 className="card-title">Live Webcam</h2>
        <p className="card-subtitle">Real-time gesture recognition via WebSocket</p>
      </div>

      {/* Status badge */}
      <div className={`ws-status ws-status--${status}`}>
        {statusLabel[status]}
      </div>

      {/* Video feed */}
      <div className="video-wrap">
        <video ref={videoRef} className="webcam-video" muted playsInline />
        {/* Hidden canvas used for frame capture */}
        <canvas ref={canvasRef} className="hidden-canvas" />

        {/* Overlay prediction */}
        {active && (
          <div className="gesture-overlay">
            <span className="gesture-overlay-label">Detected</span>
            <span className="gesture-overlay-value">{prediction}</span>
          </div>
        )}

        {!active && (
          <div className="webcam-idle-overlay">
            <span>📷</span>
            <p>Camera is off</p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="actions">
        {!active ? (
          <button
            className="btn btn-primary"
            onClick={start}
            disabled={status === 'connecting'}
            id="webcam-start-btn"
          >
            {status === 'connecting' ? <><span className="spinner" /> Connecting…</> : 'Start Camera'}
          </button>
        ) : (
          <button className="btn btn-danger" onClick={stop} id="webcam-stop-btn">
            Stop Camera
          </button>
        )}
      </div>

      {errMsg && <div className="error-box">{errMsg}</div>}

      {/* History */}
      {history.length > 0 && (
        <div className="history">
          <p className="history-title">Recent Detections</p>
          <div className="history-list">
            {history.map((h, i) => (
              <span key={i} className="history-chip" style={{ opacity: 1 - i * 0.08 }}>
                {h}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveWebcam;
