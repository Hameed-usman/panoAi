import React from 'react'

const Background = ({ children }) => {
  return (
    <div style={{
      position: 'relative',
      minHeight: '100vh',
      backgroundColor: '#FAFAF8',
      backgroundImage: 'linear-gradient(135deg, #FFFFFF 0%, #FAF7F2 50%, #EBE8E2 100%)',
      overflow: 'hidden'
    }}>
      {/* Subtle gradient overlay */}
      <div style={{
        position: 'fixed',
        inset: 0,
        background: 'radial-gradient(circle at 30% 50%, rgba(212, 165, 116, 0.08), transparent 50%), radial-gradient(circle at 70% 50%, rgba(160, 130, 109, 0.08), transparent 50%)',
        pointerEvents: 'none',
        zIndex: 0
      }} />
      
      {/* Ambient glow effects */}
      <div style={{
        position: 'fixed',
        top: '10%',
        left: '10%',
        width: '500px',
        height: '500px',
        backgroundColor: 'rgba(212, 165, 116, 0.05)',
        borderRadius: '50%',
        filter: 'blur(80px)',
        pointerEvents: 'none',
        zIndex: 0
      }} />
      <div style={{
        position: 'fixed',
        bottom: '10%',
        right: '10%',
        width: '500px',
        height: '500px',
        backgroundColor: 'rgba(160, 130, 109, 0.05)',
        borderRadius: '50%',
        filter: 'blur(80px)',
        pointerEvents: 'none',
        zIndex: 0
      }} />
      
      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        {children}
      </div>
    </div>
  )
}

export default Background
