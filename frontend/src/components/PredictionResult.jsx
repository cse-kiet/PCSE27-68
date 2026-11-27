import React from 'react';

/**
 * Displays the prediction result returned by the backend:
 * - predicted_class
 * - confidence (multiplied by 100 and displayed as percentage)
 */
export default function PredictionResult({ result }) {
  if (!result) return null;

  const { predicted_class, confidence } = result;
  const percentage = (confidence * 100).toFixed(2);

  return (
    <div className="prediction-result-card">
      <h3 className="result-card-title">Prediction Result</h3>
      <div className="result-grid">
        <div className="result-item">
          <span className="result-label">Prediction:</span>
          <span className="result-value class-name">{predicted_class}</span>
        </div>
        <div className="result-item">
          <span className="result-label">Confidence:</span>
          <span className="result-value confidence-value">{percentage}%</span>
        </div>
      </div>

      <div className="confidence-meter-container">
        <div className="confidence-bar-background">
          <div
            className="confidence-bar-fill"
            style={{ width: `${Math.min(Math.max(percentage, 0), 100)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

