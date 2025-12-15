import React, { useState } from 'react'

const ImageThumbnail = ({ image, onRemove }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <div
      style={{
        position: 'relative',
        aspectRatio: '1',
        borderRadius: '1rem',
        overflow: 'hidden',
        backgroundColor: '#F5F3F0',
        transition: 'all 0.3s ease',
        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
        boxShadow: isHovered ? '0 20px 25px -5px rgba(139, 111, 71, 0.15)' : '0 4px 6px -1px rgba(139, 111, 71, 0.1)',
        border: '1px solid #E8E6E1',
        cursor: 'pointer'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <img
        src={image.preview}
        alt={image.name}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transition: 'all 0.3s ease',
          opacity: imageLoaded ? 1 : 0
        }}
        onLoad={() => setImageLoaded(true)}
      />

      {/* Loading skeleton */}
      {!imageLoaded && (
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#E8E6E1',
          animation: 'pulse 2s ease-in-out infinite'
        }} />
      )}

      {/* Overlay on hover */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.2), transparent)',
          transition: 'opacity 0.3s ease',
          opacity: isHovered ? 1 : 0,
          pointerEvents: 'none'
        }}
      />

      {/* Remove button */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          onRemove(image.id)
        }}
        style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          transition: 'all 0.2s ease',
          cursor: 'pointer',
          opacity: isHovered ? 1 : 0,
          transform: isHovered ? 'translateY(0) scale(1)' : 'translateY(-8px) scale(0.8)',
          zIndex: 10
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#EF4444'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.9)'
        }}
        aria-label="Remove image"
      >
        <span style={{
          fontSize: '16px',
          fontWeight: 'bold',
          color: isHovered && event?.target?.style?.backgroundColor === '#EF4444' ? 'white' : '#1A1714'
        }}>
          ✕
        </span>
      </button>

      {/* Image name tooltip on hover */}
      {isHovered && (
        <div style={{
          position: 'absolute',
          bottom: '8px',
          left: '8px',
          right: '8px',
          zIndex: 5
        }}>
          <p style={{
            fontSize: '0.75rem',
            color: 'white',
            fontWeight: '500',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            padding: '6px 8px',
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(4px)',
            borderRadius: '0.375rem'
          }}>
            {image.name}
          </p>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  )
}

export default ImageThumbnail
