import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, X, Loader2 } from 'lucide-react';
import { uploadImage } from '../api/axios';

const ImageUpload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setPrediction(null);
      setError(null);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const selectedFile = e.dataTransfer.files[0];
      if (selectedFile.type.startsWith('image/')) {
        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile));
        setPrediction(null);
        setError(null);
      } else {
        setError('Please drop an image file.');
      }
    }
  };

  const handleSubmit = async () => {
    if (!file) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const result = await uploadImage(file);
      setPrediction(result.prediction);
    } catch (err) {
      console.error(err);
      setError('Failed to analyze image. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const clearSelection = () => {
    setFile(null);
    setPreview(null);
    setPrediction(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="two-column-layout">
      {/* Input Column */}
      <div className="input-column">
        <div className="glass-panel">
          <h2 style={{ marginBottom: '1.5rem', fontFamily: 'Outfit, sans-serif' }}>Image Input</h2>
          {!preview ? (
            <div 
              className="upload-area"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                style={{ display: 'none' }} 
                accept="image/*"
                onChange={handleFileChange}
              />
              <ImageIcon size={48} className="upload-icon" />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontWeight: 600 }}>Upload an Image</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Drag and drop or click to browse</p>
            </div>
          ) : (
            <div className="preview-container">
              <button className="remove-btn" onClick={clearSelection}>
                <X size={20} />
              </button>
              <img src={preview} alt="Preview" className="preview-media" />
            </div>
          )}

          {file && !prediction && (
            <button 
              className="btn-primary" 
              onClick={handleSubmit} 
              disabled={loading}
            >
              {loading ? (
                <><Loader2 className="loader-spinner" /> Analyzing Image...</>
              ) : (
                <><Upload /> Analyze Gesture</>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Output Column */}
      <div className="output-column">
        <div className="glass-panel">
          {!prediction && !loading && !error && (
            <div style={{ color: 'var(--text-secondary)' }}>
              <ImageIcon size={48} style={{ opacity: 0.2, margin: '0 auto 1rem auto', display: 'block' }} />
              <p>Upload an image and analyze it to see the prediction here.</p>
            </div>
          )}

          {loading && (
            <div style={{ color: 'var(--accent-primary)' }}>
              <Loader2 size={48} className="loader-spinner" style={{ margin: '0 auto 1rem auto', display: 'block' }} />
              <p>Processing image with GestureCNN...</p>
            </div>
          )}

          {error && (
            <div style={{ color: 'var(--error)' }}>
              <X size={48} style={{ margin: '0 auto 1rem auto', display: 'block' }} />
              <p>{error}</p>
            </div>
          )}

          {prediction && (
            <div className="prediction-result" style={{ margin: 0, width: '100%' }}>
              <div className="prediction-label">Detected Gesture</div>
              <div className="prediction-value">{prediction}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;
