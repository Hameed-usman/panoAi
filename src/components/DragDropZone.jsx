import React, { useState, useRef } from 'react'

const DragDropZone = ({ onFilesSelected, disabled, maxFiles }) => {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDragIn = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!disabled && e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true)
    }
  }

  const handleDragOut = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    if (disabled) return

    const files = Array.from(e.dataTransfer.files)
    const imageFiles = files.filter(file => file.type.startsWith('image/'))
    
    if (imageFiles.length > 0) {
      onFilesSelected(imageFiles)
    }
  }

  const handleFileInput = (e) => {
    if (disabled) return
    
    const files = Array.from(e.target.files)
    if (files.length > 0) {
      onFilesSelected(files)
    }
    e.target.value = ''
  }

  const handleClick = () => {
    if (!disabled) {
      fileInputRef.current?.click()
    }
  }

  return (
    <div
      style={{
        position: 'relative',
        borderRadius: '1rem',
        border: '2px dashed',
        padding: '3rem',
        transition: 'all 0.3s ease',
        cursor: disabled ? 'not-allowed' : 'pointer',
        borderColor: isDragging && !disabled ? '#8B6F47' : disabled ? '#D4A574' : '#D4A574',
        backgroundColor: isDragging && !disabled 
          ? 'rgba(212, 165, 116, 0.15)' 
          : disabled 
          ? 'rgba(212, 165, 116, 0.08)'
          : 'rgba(212, 165, 116, 0.08)',
        opacity: disabled ? 0.6 : 1,
        transform: isDragging && !disabled ? 'scale(1.02)' : 'scale(1)',
        boxShadow: isDragging && !disabled ? '0 0 30px rgba(139, 111, 71, 0.15)' : 'none'
      }}
      onDragEnter={handleDragIn}
      onDragLeave={handleDragOut}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <input
        ref={fileInputRef}
        id="file-input"
        type="file"
        multiple
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFileInput}
        disabled={disabled}
      />

      <div style={{ textAlign: 'center' }}>
        {/* Upload Icon */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          marginBottom: '1rem',
          background: isDragging && !disabled 
            ? 'linear-gradient(135deg, #8B6F47, #A0826D)' 
            : 'linear-gradient(135deg, #D4A574, #8B6F47)',
          color: 'white',
          fontSize: '32px',
          transition: 'all 0.3s ease',
          transform: isDragging && !disabled ? 'scale(1.2)' : 'scale(1)',
          boxShadow: isDragging && !disabled ? '0 8px 16px rgba(139, 111, 71, 0.3)' : 'none'
        }}>
          📤
        </div>

        {/* Text */}
        <h3 style={{
          fontSize: '1.125rem',
          fontWeight: '600',
          color: '#1A1714',
          marginBottom: '0.5rem'
        }}>
          {disabled ? 'Maximum images reached' : 'Drag & Drop Your Images Here'}
        </h3>
        <p style={{
          fontSize: '0.875rem',
          color: '#5C4F47',
          marginBottom: '0.25rem'
        }}>
          {disabled ? 'Remove images to upload more' : `Click to Upload (1-${maxFiles || 5} images)`}
        </p>
        {!disabled && (
          <p style={{
            fontSize: '0.75rem',
            color: '#8B7D75'
          }}>
            PNG, JPG, WEBP, GIF up to 10MB each
          </p>
        )}
      </div>
    </div>
  )
}

export default DragDropZone