import React, { useState, useEffect, useCallback } from 'react';
import BackendStatus from './components/BackendStatus';
import ImageUploader from './components/ImageUploader';
import PredictionResult from './components/PredictionResult';
import './App.css';

// By default, use relative path ('') so requests go through Vite's dev proxy (configured in vite.config.js),
// which forwards to http://127.0.0.1:8000 and avoids browser CORS restrictions with the unmodified FastAPI backend.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export default function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [predictionResult, setPredictionResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [backendStatus, setBackendStatus] = useState('checking'); // 'checking' | 'connected' | 'offline'

  // Health check: GET /health
  const checkBackendHealth = useCallback(async () => {
    setBackendStatus('checking');
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      if (!response.ok) {
        setBackendStatus('offline');
        return;
      }
      const data = await response.json();
      if (data && data.status === 'ok') {
        setBackendStatus('connected');
      } else {
        setBackendStatus('offline');
      }
    } catch {
      setBackendStatus('offline');
    }
  }, []);

  useEffect(() => {
    checkBackendHealth();
    // Periodically re-check health status every 15 seconds
    const interval = setInterval(checkBackendHealth, 15000);
    return () => clearInterval(interval);
  }, [checkBackendHealth]);

  // Clean up object URL when component unmounts or previewUrl changes
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileSelect = (file, url) => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(file);
    setPreviewUrl(url);
    setPredictionResult(null);
    setError(null);
  };

  const handleRemoveImage = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(null);
    setPredictionResult(null);
    setError(null);
  };

  const handlePrediction = async () => {
    if (!selectedFile) {
      setError('No image selected. Please choose a fundus image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setPredictionResult(null);

    try {
      const formData = new FormData();
      // Field name MUST be "file"
      formData.append('file', selectedFile);

      // POST /predict
      // Do NOT manually set Content-Type header so browser sets multipart/form-data with boundary
      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(
          `Prediction request failed with status ${response.status}. Please check backend service.`
        );
      }

      const data = await response.json();

      if (
        !data ||
        typeof data.predicted_class === 'undefined' ||
        typeof data.confidence === 'undefined'
      ) {
        throw new Error('Unexpected API response format received from backend.');
      }

      setPredictionResult(data);
    } catch (err) {
      if (err.name === 'TypeError' && err.message.includes('Failed to fetch')) {
        setError(
          'Backend unavailable. Please verify the FastAPI backend is running at http://127.0.0.1:8000.'
        );
        setBackendStatus('offline');
      } else {
        setError(err.message || 'An unexpected error occurred during prediction.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      {/* Header section */}
      <header className="app-header">
        <div className="header-top">
          <span className="project-badge">B.Tech Major Project</span>
          <BackendStatus status={backendStatus} onRefresh={checkBackendHealth} />
        </div>
        <h1 className="project-title">
          Deep Learning Models for Early Detection of Genetic Eye Diseases
        </h1>
        <p className="project-description">
          An automated deep learning system for classification and early detection of inherited
          retinal and genetic eye diseases from fundus images using EfficientNet-B0.
        </p>
      </header>

      {/* Main card */}
      <main className="main-content">
        {/* Error notification */}
        {error && (
          <div className="error-banner" role="alert">
            <span className="error-icon">⚠️</span>
            <span className="error-message">{error}</span>
            <button
              type="button"
              className="error-dismiss"
              onClick={() => setError(null)}
              aria-label="Dismiss error"
            >
              ✕
            </button>
          </div>
        )}

        {/* Image Uploader & Preview */}
        <section className="card upload-section">
          <ImageUploader
            file={selectedFile}
            previewUrl={previewUrl}
            onFileSelect={handleFileSelect}
            onRemove={handleRemoveImage}
            onError={(msg) => setError(msg)}
            disabled={isLoading}
          />

          {/* Predict Action Button */}
          <div className="action-row">
            <button
              type="button"
              className="btn btn-primary predict-btn"
              onClick={handlePrediction}
              disabled={!selectedFile || isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  <span>Analyzing Image...</span>
                </>
              ) : (
                'Predict'
              )}
            </button>
          </div>
        </section>

        {/* Prediction Results */}
        {predictionResult && (
          <section className="card result-section">
            <PredictionResult result={predictionResult} />
          </section>
        )}
      </main>

      {/* Footer / Medical Disclaimer */}
      <footer className="app-footer">
        <p className="disclaimer-text">
          <strong>Disclaimer:</strong> Research/educational prototype. Not clinically validated.
          Not intended to replace professional medical diagnosis.
        </p>
      </footer>
    </div>
  );
}

