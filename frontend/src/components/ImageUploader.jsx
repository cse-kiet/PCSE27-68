import React, { useRef } from 'react';

const ALLOWED_EXTENSIONS = ['png', 'jpg', 'jpeg'];
const ALLOWED_MIME_TYPES = ['image/png', 'image/jpeg', 'image/jpg'];

/**
 * Handles image selection, validation, preview, and replacement/removal.
 * No ML preprocessing is performed here.
 */
export default function ImageUploader({
  file,
  previewUrl,
  onFileSelect,
  onRemove,
  onError,
  disabled
}) {
  const fileInputRef = useRef(null);

  const validateAndProcessFile = (selectedFile) => {
    if (!selectedFile) return;

    // Check extension
    const extension = selectedFile.name.split('.').pop().toLowerCase();
    const isExtensionValid = ALLOWED_EXTENSIONS.includes(extension);
    const isMimeValid = ALLOWED_MIME_TYPES.includes(selectedFile.type);

    if (!isExtensionValid && !isMimeValid) {
      onError('Unsupported file type. Please upload a PNG, JPG, or JPEG image.');
      return;
    }

    // Clear any previous error and create preview
    const objectUrl = URL.createObjectURL(selectedFile);
    onFileSelect(selectedFile, objectUrl);
  };

  const handleInputChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      validateAndProcessFile(selectedFile);
    }
    // Reset file input value so selecting the same file again triggers change
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (disabled) return;
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      validateAndProcessFile(droppedFile);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const triggerPicker = () => {
    if (disabled) return;
    fileInputRef.current?.click();
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div className="image-uploader-card">
      <input
        ref={fileInputRef}
        type="file"
        accept=".png,.jpg,.jpeg,image/png,image/jpeg"
        onChange={handleInputChange}
        style={{ display: 'none' }}
        disabled={disabled}
      />

      {!previewUrl ? (
        <div
          className={`dropzone ${disabled ? 'disabled' : ''}`}
          onClick={triggerPicker}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && triggerPicker()}
        >
          <div className="dropzone-icon">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
          </div>
          <p className="dropzone-title">Click to upload or drag and drop fundus image</p>
          <p className="dropzone-subtitle">Supported formats: PNG, JPG, JPEG</p>
        </div>
      ) : (
        <div className="preview-container">
          <div className="preview-image-wrapper">
            <img src={previewUrl} alt="Selected Fundus Preview" className="preview-image" />
          </div>
          <div className="preview-info">
            <div className="file-meta">
              <span className="file-name" title={file?.name}>
                {file?.name}
              </span>
              <span className="file-size">{formatFileSize(file?.size)}</span>
            </div>
            <div className="preview-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={triggerPicker}
                disabled={disabled}
              >
                Replace Image
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={onRemove}
                disabled={disabled}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

