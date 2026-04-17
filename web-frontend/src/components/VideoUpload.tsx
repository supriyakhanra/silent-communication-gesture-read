import React, { useRef, useState, useCallback } from 'react';
import { uploadVideo, PredictionResponse } from '../api/axios';

const ACCEPTED = 'video/mp4,video/webm,video/ogg,video/avi,video/quicktime';

const VideoUpload: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFile = (f: File) => {
    setFile(f);
    setResult(null);
    setError(null);
    setProgress(0);
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) handleFile(e.target.files[0]);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f && f.type.startsWith('video/')) handleFile(f);
  }, []);

  const onSubmit = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);

    // Simulate progress animation while uploading
    let pct = 0;
    const tick = setInterval(() => {
      pct = Math.min(pct + Math.random() * 8, 90);
      setProgress(Math.round(pct));
    }, 200);

    try {
      const res = await uploadVideo(file);
      clearInterval(tick);
      setProgress(100);
      setResult(res);
    } catch (err: unknown) {
      clearInterval(tick);
      setProgress(0);
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setResult(null);
    setError(null);
    setProgress(0);
    if (inputRef.current) inputRef.current.value = '';
  };

  const sizeMB = file ? (file.size / 1_048_576).toFixed(1) : null;

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-icon">🎬</span>
        <h2 className="card-title">Video Upload</h2>
        <p className="card-subtitle">Upload a video — we sample every 10th frame</p>
      </div>

      {/* Drop Zone */}
      <div
        className={`drop-zone ${dragging ? 'dragging' : ''} ${file ? 'has-file' : ''}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        {file ? (
          <div className="file-info">
            <span className="file-icon">🎞️</span>
            <span className="file-name">{file.name}</span>
            <span className="file-size">{sizeMB} MB</span>
          </div>
        ) : (
          <div className="drop-placeholder">
            <span className="drop-icon">🎥</span>
            <p>Drag & drop or <span className="link">click to browse</span></p>
            <p className="hint">MP4 · WebM · AVI · MOV</p>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED}
          onChange={onInputChange}
          className="hidden-input"
          id="video-file-input"
        />
      </div>

      {/* Progress bar */}
      {loading && (
        <div className="progress-wrap">
          <div className="progress-bar" style={{ width: `${progress}%` }} />
          <span className="progress-text">{progress}%</span>
        </div>
      )}

      {/* Actions */}
      <div className="actions">
        {file && (
          <button className="btn btn-ghost" onClick={reset} disabled={loading}>
            Clear
          </button>
        )}
        <button
          className="btn btn-primary"
          onClick={onSubmit}
          disabled={!file || loading}
          id="video-submit-btn"
        >
          {loading ? <><span className="spinner" /> Analysing…</> : 'Predict Gesture'}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className={`result-box ${result.status}`}>
          <span className="result-label">Dominant Gesture</span>
          <span className="result-value">{result.prediction}</span>
          <span className="result-filename">{result.filename}</span>
        </div>
      )}

      {error && <div className="error-box">{error}</div>}
    </div>
  );
};

export default VideoUpload;
