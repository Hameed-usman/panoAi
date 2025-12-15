import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Result = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { prompt, images } = location.state || {}
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      margin: 0,
      padding: 0,
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #FAFAF8 0%, #F5F3F0 50%, #EBE8E2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", sans-serif'
    }}>
      {/* Background decorations */}
      <div style={{
        position: 'fixed',
        top: '-15%',
        left: '-5%',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(212, 165, 116, 0.2), transparent)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 0
      }} />
      <div style={{
        position: 'fixed',
        bottom: '-15%',
        right: '-5%',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(160, 130, 109, 0.2), transparent)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      {isLoading ? (
        // Loading State
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          position: 'relative',
          zIndex: 1
        }}>
          <div style={{
            width: '100px',
            height: '100px',
            border: '6px solid rgba(212, 165, 116, 0.2)',
            borderTop: '6px solid #D4A574',
            borderRadius: '50%',
            animation: 'spin 1.5s linear infinite'
          }} />
          <p style={{ fontSize: '18px', color: '#5C4F47', margin: 0, fontWeight: '500' }}>Processing Your Request...</p>
        </div>
      ) : (
        // Success State
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '32px',
          maxWidth: '600px',
          padding: '48px',
          position: 'relative',
          zIndex: 1,
          textAlign: 'center'
        }}>
          <div style={{ animation: 'bounce 0.6s ease-out' }}>
            <span style={{ fontSize: '80px' }}>✅</span>
          </div>

          <div>
            <h1 style={{ fontSize: '42px', fontWeight: '700', color: '#1A1714', margin: 0 }}>Analysis Complete!</h1>
            <p style={{ fontSize: '16px', color: '#5C4F47', margin: '12px 0 0 0' }}>Your images have been processed with the selected enhancements</p>
          </div>

          {/* Summary Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
            width: '100%',
            marginTop: '12px'
          }}>
            <div style={{
              padding: '24px',
              background: 'rgba(212, 165, 116, 0.1)',
              border: '1px solid rgba(212, 165, 116, 0.2)',
              borderRadius: '12px',
              animation: 'slideInUp 0.5s ease-out 0.1s both'
            }}>
              <p style={{ fontSize: '12px', fontWeight: '600', color: '#8B6F47', margin: 0, textTransform: 'uppercase' }}>Enhancements Applied</p>
              <p style={{ fontSize: '14px', color: '#1A1714', margin: '8px 0 0 0', fontFamily: 'monospace', lineHeight: '1.4' }}>{prompt}</p>
            </div>

            <div style={{
              padding: '24px',
              background: 'rgba(212, 165, 116, 0.1)',
              border: '1px solid rgba(212, 165, 116, 0.2)',
              borderRadius: '12px',
              animation: 'slideInUp 0.5s ease-out 0.2s both'
            }}>
              <p style={{ fontSize: '12px', fontWeight: '600', color: '#8B6F47', margin: 0, textTransform: 'uppercase' }}>Images Processed</p>
              <p style={{ fontSize: '32px', fontWeight: '700', color: '#D4A574', margin: '8px 0 0 0' }}>{images?.length || 0}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
            width: '100%',
            marginTop: '12px'
          }}>
            <button
              onClick={() => navigate('/')}
              style={{
                padding: '14px 24px',
                background: 'linear-gradient(135deg, #D4A574, #8B6F47)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                animation: 'slideInUp 0.5s ease-out 0.3s both'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(212, 165, 116, 0.3)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              Analyze More
            </button>

            <button
              onClick={() => window.print()}
              style={{
                padding: '14px 24px',
                background: 'transparent',
                color: '#8B6F47',
                border: '2px solid rgba(212, 165, 116, 0.4)',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                animation: 'slideInUp 0.5s ease-out 0.4s both'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.8)'
                e.currentTarget.style.background = 'rgba(212, 165, 116, 0.08)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.4)'
                e.currentTarget.style.background = 'transparent'
              }}
            >
              Save Results
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes bounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}

export default Result
