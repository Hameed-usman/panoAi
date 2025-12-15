import React, { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Analyzing = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const images = location.state?.images || []
  const [suggestions, setSuggestions] = useState([])
  const [selectedSuggestions, setSelectedSuggestions] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(true)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const imageCarouselRef = useRef(null)

  const mockSuggestions = [
    { id: 1, icon: '💡', title: 'Improve Lighting' },
    { id: 2, icon: '🎨', title: 'Enhance Colors' },
    { id: 3, icon: '✨', title: 'Add Clarity' },
    { id: 4, icon: '🌈', title: 'Balance Colors' },
    { id: 5, icon: '⚙️', title: 'Boost Contrast' },
    { id: 6, icon: '🔍', title: 'Reduce Noise' },
  ]

  useEffect(() => {
    const timer = setTimeout(() => {
      setSuggestions(mockSuggestions)
      setIsAnalyzing(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  // Auto-scroll image carousel
  useEffect(() => {
    if (images.length === 0) return
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % images.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [images])

  const handleSuggestionToggle = (suggestion) => {
    const isSelected = selectedSuggestions.find(s => s.id === suggestion.id)
    if (isSelected) {
      setSelectedSuggestions(selectedSuggestions.filter(s => s.id !== suggestion.id))
      setInputValue(inputValue.replace(suggestion.title + ', ', '').replace(suggestion.title, '').trim())
    } else {
      const newList = [...selectedSuggestions, suggestion]
      setSelectedSuggestions(newList)
      const newValue = inputValue ? inputValue + ', ' + suggestion.title : suggestion.title
      setInputValue(newValue)
    }
  }

  const handleRedirect = () => {
    if (inputValue.trim()) {
      navigate('/result', { state: { prompt: inputValue, images } })
    }
  }

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      margin: 0,
      padding: 0,
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #FAFAF8 0%, #F5F3F0 50%, #EBE8E2 100%)',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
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

      {/* LEFT: Image Carousel & Input */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        padding: '60px 48px',
        gap: '40px',
        borderRight: '1px solid rgba(212, 165, 116, 0.15)',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 1,
        background: 'rgba(139, 111, 71, 0.02)'
      }}>
        {/* Processing Animation */}
        {isAnalyzing ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '24px'
          }}>
            <div style={{
              width: '100px',
              height: '100px',
              border: '5px solid rgba(212, 165, 116, 0.2)',
              borderTop: '5px solid #D4A574',
              borderRadius: '50%',
              animation: 'spin 2s linear infinite'
            }} />
            <p style={{ fontSize: '18px', color: '#5C4F47', margin: 0, fontWeight: '600' }}>Analyzing Images...</p>
          </div>
        ) : (
          <>
            {/* Image Carousel */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '20px',
              width: '100%',
              maxWidth: '300px'
            }}>
              <div
                ref={imageCarouselRef}
                style={{
                  width: '280px',
                  height: '280px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '3px solid rgba(212, 165, 116, 0.3)',
                  background: 'rgba(232, 230, 225, 0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  boxShadow: '0 20px 60px rgba(212, 165, 116, 0.15)'
                }}
              >
                {images[currentImageIndex] ? (
                  typeof images[currentImageIndex] === 'object' && images[currentImageIndex].preview ? (
                    <img
                      src={images[currentImageIndex].preview}
                      alt={`image-${currentImageIndex}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        animation: 'fadeIn 0.5s ease-out'
                      }}
                    />
                  ) : (
                    <div style={{ fontSize: '64px' }}>📷</div>
                  )
                ) : (
                  <div style={{ fontSize: '64px' }}>📷</div>
                )}
              </div>

              {/* Image Counter */}
              <div style={{
                fontSize: '14px',
                fontWeight: '600',
                color: '#D4A574'
              }}>
                Image {currentImageIndex + 1} of {images.length}
              </div>

              {/* Progress Dots */}
              <div style={{
                display: 'flex',
                gap: '8px',
                justifyContent: 'center'
              }}>
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    style={{
                      width: idx === currentImageIndex ? '24px' : '12px',
                      height: '12px',
                      borderRadius: '6px',
                      background: idx === currentImageIndex ? '#D4A574' : 'rgba(212, 165, 116, 0.3)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Input Box */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              width: '100%',
              maxWidth: '300px'
            }}>
              <label style={{
                fontSize: '12px',
                fontWeight: '600',
                color: '#8B6F47',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                Selected Enhancements
              </label>
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Click suggestions to add them here..."
                style={{
                  width: '100%',
                  minHeight: '100px',
                  padding: '16px',
                  background: 'rgba(232, 230, 225, 0.5)',
                  border: '2px solid rgba(212, 165, 116, 0.2)',
                  borderRadius: '12px',
                  fontSize: '13px',
                  color: '#1A1714',
                  fontFamily: 'monospace',
                  lineHeight: '1.5',
                  transition: 'all 0.3s ease',
                  resize: 'none'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.background = 'rgba(232, 230, 225, 0.7)'
                  e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.5)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.background = 'rgba(232, 230, 225, 0.5)'
                  e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.2)'
                }}
              />
            </div>
          </>
        )}
      </div>

      {/* RIGHT: Suggestions with Checkboxes */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        padding: '60px 48px',
        gap: '28px',
        overflowY: 'auto',
        scrollbarWidth: 'none',
        position: 'relative',
        zIndex: 1
      }}>
        <style>{`div::-webkit-scrollbar { display: none; }`}</style>

        <div>
          <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#1A1714', margin: 0 }}>Enhancements</h2>
          <p style={{ fontSize: '14px', color: '#5C4F47', margin: '8px 0 0 0' }}>Select enhancements to apply</p>
        </div>

        {isAnalyzing ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '16px'
          }}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                style={{
                  height: '80px',
                  background: 'rgba(212, 165, 116, 0.1)',
                  border: '1px solid rgba(212, 165, 116, 0.15)',
                  borderRadius: '12px',
                  animation: 'pulse 1.5s ease-in-out infinite'
                }}
              />
            ))}
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '16px'
          }}>
            {suggestions.map((sugg, idx) => {
              const isSelected = selectedSuggestions.find(s => s.id === sugg.id)
              return (
                <div
                  key={sugg.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '16px',
                    background: isSelected ? 'rgba(212, 165, 116, 0.2)' : 'rgba(212, 165, 116, 0.08)',
                    border: isSelected ? '2px solid #D4A574' : '1px solid rgba(212, 165, 116, 0.2)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                    animation: 'slideInUp 0.4s ease-out',
                    animationDelay: `${idx * 0.08}s`,
                    animationFillMode: 'both'
                  }}
                  onClick={() => handleSuggestionToggle(sugg)}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.background = 'rgba(212, 165, 116, 0.12)'
                      e.currentTarget.style.transform = 'translateX(4px)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.background = 'rgba(212, 165, 116, 0.08)'
                      e.currentTarget.style.transform = 'translateX(0)'
                    }
                  }}
                >
                  {/* Checkbox */}
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '6px',
                    border: isSelected ? '2px solid #D4A574' : '2px solid rgba(212, 165, 116, 0.3)',
                    background: isSelected ? '#D4A574' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s ease',
                    flexShrink: 0
                  }}>
                    {isSelected && <span style={{ color: 'white', fontSize: '14px', fontWeight: 'bold' }}>✓</span>}
                  </div>

                  {/* Content */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '18px' }}>{sugg.icon}</span>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: '#1A1714' }}>{sugg.title}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {!isAnalyzing && (
          <button
            onClick={handleRedirect}
            disabled={!inputValue.trim()}
            style={{
              padding: '16px 32px',
              background: inputValue.trim() ? 'linear-gradient(135deg, #D4A574, #8B6F47)' : 'rgba(212, 165, 116, 0.3)',
              color: inputValue.trim() ? 'white' : '#8B6F47',
              border: 'none',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: '700',
              cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
              transition: 'all 0.3s ease',
              boxShadow: inputValue.trim() ? '0 12px 32px rgba(212, 165, 116, 0.2)' : 'none',
              marginTop: '20px',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}
            onMouseEnter={(e) => {
              if (inputValue.trim()) {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 20px 48px rgba(212, 165, 116, 0.35)'
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = inputValue.trim() ? '0 12px 32px rgba(212, 165, 116, 0.2)' : 'none'
            }}
          >
            Proceed →
          </button>
        )}
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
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
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  )
}

export default Analyzing
