import React, { useState } from 'react'

const GenerateButton = ({ disabled, onClick }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: '100%',
        padding: '1rem 2rem',
        borderRadius: '9999px',
        fontWeight: '600',
        fontSize: '1rem',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        transition: 'all 0.3s ease',
        transform: disabled ? 'scale(1)' : isHovered ? 'scale(1.05)' : 'scale(1)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        border: 'none',
        background: disabled 
          ? '#D4A574'
          : 'linear-gradient(to right, #8B6F47, #A0826D)',
        opacity: disabled ? 0.6 : 1,
        boxShadow: disabled 
          ? 'none'
          : isHovered 
          ? '0 20px 25px -5px rgba(139, 111, 71, 0.3)'
          : '0 10px 15px -3px rgba(139, 111, 71, 0.2)'
      }}
      onMouseEnter={() => !disabled && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseDown={() => !disabled && setIsHovered(false)}
    >
      <span>✨ Generate with AI</span>
      <span style={{
        display: 'inline-block',
        animation: disabled ? 'none' : 'pulse 2s ease-in-out infinite'
      }}>
        →
      </span>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: translateX(0); }
          50% { opacity: 0.6; transform: translateX(4px); }
        }
      `}</style>
    </button>
  )
}

export default GenerateButton
