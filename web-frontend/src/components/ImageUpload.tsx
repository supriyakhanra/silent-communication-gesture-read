import React, { useRef, useState, useCallback } from 'react';
import { uploadImage, PredictionResponse } from '../api/axios';

const ACCEPTED = 'image/jpeg,image/png,image/webp,image/gif';

const ImageUpload: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (f: File) => {
    setFile(f);
    setResult(null);
    setError(null);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(f);
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) handleFile(e.target.files[0]);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f && f.type.startsWith('image/')) handleFile(f);
  }, []);

  const onSubmit = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await uploadImage(file);
      setResult(res);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-icon">🖼️</span>
        <h2 className="card-title">Image Upload</h2>
        <p className="card-subtitle">Upload a JPEG or PNG to detect the gesture</p>
      </div>

      {/* Drop Zone */}
      <div
        className={`drop-zone ${dragging ? 'dragging' : ''} ${preview ? 'has-preview' : ''}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        {preview ? (
          <img src={preview} alt="preview" className="preview-img" />
        ) : (
          <div className="drop-placeholder">
            <span className="drop-icon">📂</span>
            <p>Drag & drop or <span className="link">click to browse</span></p>
            <p className="hint">JPEG · PNG · WebP</p>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED}
          onChange={onInputChange}
          className="hidden-input"
          id="image-file-input"
        />
      </div>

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
          id="image-submit-btn"
        >
          {loading ? <span className="spinner" /> : 'Predict Gesture'}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className={`result-box ${result.status}`}>
          <span className="result-label">Detected Gesture</span>
          <span className="result-value">{result.prediction}</span>
          <span className="result-filename">{result.filename}</span>
        </div>
      )}

      {error && <div className="error-box">{error}</div>}
    </div>
  );
};

export default ImageUpload;
