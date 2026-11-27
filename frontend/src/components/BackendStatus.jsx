import React from 'react';

/**
 * Displays the current backend connection status by pinging GET /health
 */
export default function BackendStatus({ status, onRefresh }) {
  const isConnected = status === 'connected';
  const isChecking = status === 'checking';

  let statusText = 'Backend: Offline';
  let badgeClass = 'status-badge offline';

  if (isConnected) {
    statusText = 'Backend: Connected';
    badgeClass = 'status-badge connected';
  } else if (isChecking) {
    statusText = 'Backend: Checking...';
    badgeClass = 'status-badge checking';
  }

  return (
    <div className="backend-status-container">
      <div className={badgeClass} title="FastAPI server at http://127.0.0.1:8000">
        <span className="status-dot"></span>
        <span className="status-text">{statusText}</span>
      </div>
      {onRefresh && (
        <button
          type="button"
          onClick={onRefresh}
          className="refresh-status-btn"
          title="Refresh backend status"
          disabled={isChecking}
        >
          ↻
        </button>
      )}
    </div>
  );
}

