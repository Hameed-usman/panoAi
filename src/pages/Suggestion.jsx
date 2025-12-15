import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Suggestion = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const images = location.state?.images || []
  const [suggestions, setSuggestions] = useState([])
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (images.length === 0) {
      navigate('/')
      return
    }

    // Simulate loading suggestions
    const timer = setTimeout(() => {
      // Mock suggestions data
      const mockSuggestions = [
        {
          category: 'Lighting',
          suggestions: [
            'Improve natural lighting - Position subject closer to windows',
            'Add fill light to reduce shadows',
            'Avoid backlighting for better subject visibility'
          ],
          icon: '💡'
        },
        {
          category: 'Composition',
          suggestions: [
            'Apply rule of thirds for better framing',
            'Increase depth of field for more dimensionality',
            'Center your main subject for better focus'
          ],
          icon: '🎨'
        },
        {
          category: 'Color & Contrast',
          suggestions: [
            'Increase vibrance to make colors pop',
            'Enhance contrast for more impact',
            'Balance color temperature for warmth'
          ],
          icon: '🌈'
        },
        {
          category: 'Technical',
          suggestions: [
            'Use lower ISO for cleaner images',
            'Increase shutter speed to reduce motion blur',
            'Use aperture f/5.6 - f/8 for sharpness'
          ],
          icon: '⚙️'
        },
        {
          category: 'Post-Processing',
          suggestions: [
            'Apply subtle vignette effect',
            'Sharpen details for crisp appearance',
            'Adjust white balance for natural tones'
          ],
          icon: '✨'
        }
      ]
      setSuggestions(mockSuggestions)
      setIsLoading(false)
    }, 800)

    return () => clearTimeout(timer)
  }, [images, navigate])

  return (
    <div className="min-h-screen pt-16 pb-12 px-4" style={{ backgroundColor: '#FAFAF8' }}>
      {/* Background decoration */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(212, 165, 116, 0.1), transparent)' }} />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(160, 130, 109, 0.1), transparent)' }} />
      </div>

      <div className="max-w-6xl mx-auto" style={{ animation: 'fadeInUp 0.8s ease-out' }}>
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ color: '#1A1714' }}>
            AI <span style={{ background: 'linear-gradient(to right, #8B6F47, #A0826D)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Suggestions</span>
          </h1>
          <p className="text-lg max-w-3xl mx-auto" style={{ color: '#5C4F47' }}>
            Based on our analysis of your {images.length} image{images.length > 1 ? 's' : ''}, here are personalized recommendations to improve your photography.
          </p>
        </div>

        {/* Image Carousel */}
        <div className="mb-12">
          <div className="flex gap-4 items-center justify-center flex-wrap mb-6">
            {images.map((image, index) => (
              <button
                key={image.id}
                onClick={() => setActiveImageIndex(index)}
                className="relative rounded-lg overflow-hidden transition-all duration-300"
                style={{
                  width: activeImageIndex === index ? '120px' : '80px',
                  height: activeImageIndex === index ? '120px' : '80px',
                  border: activeImageIndex === index ? '3px solid #8B6F47' : '2px solid #E8E6E1',
                  opacity: 1,
                  transform: activeImageIndex === index ? 'scale(1)' : 'scale(0.9)',
                  boxShadow: activeImageIndex === index ? '0 10px 20px rgba(139, 111, 71, 0.2)' : 'none',
                  cursor: 'pointer'
                }}
              >
                <img src={image.preview} alt={`Analyzed ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <p className="text-center text-sm" style={{ color: '#8B7D75' }}>
            Image {activeImageIndex + 1} of {images.length}
          </p>
        </div>

        {/* Suggestions Grid */}
        {isLoading ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full border-4 border-[#E8E6E1] border-t-[#8B6F47]" style={{ animation: 'spin 1s linear infinite' }} />
            <p style={{ color: '#5C4F47' }}>Loading detailed suggestions...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="rounded-2xl p-8 border transition-all duration-300 hover:shadow-lg"
                style={{
                  backgroundColor: 'white',
                  borderColor: '#E8E6E1',
                  boxShadow: '0 4px 6px -1px rgba(139, 111, 71, 0.05)',
                  animation: `slideInUp 0.6s ease-out ${index * 0.1}s backwards`
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(139, 111, 71, 0.15)'
                  e.currentTarget.style.transform = 'translateY(-4px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(139, 111, 71, 0.05)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <div className="text-4xl mb-4">{suggestion.icon}</div>
                <h3 className="text-xl font-bold mb-4" style={{ color: '#1A1714' }}>
                  {suggestion.category}
                </h3>
                <ul className="space-y-3">
                  {suggestion.suggestions.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <span className="text-[#8B6F47] font-bold text-lg mt-0.5">✓</span>
                      <span style={{ color: '#5C4F47' }} className="text-sm">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Summary Card */}
        <div className="rounded-2xl p-8 md:p-10 mb-12" style={{ background: 'linear-gradient(135deg, #D4A574 0%, #A0826D 50%, #8B6F47 100%)', border: '1px solid #C9B5A0' }}>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Improve?</h2>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Implement these suggestions in your future photography sessions to see dramatic improvements in image quality and visual impact.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/')}
                className="px-8 py-3 rounded-lg font-semibold transition-all duration-300"
                style={{
                  backgroundColor: 'white',
                  color: '#8B6F47'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.2)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                ← Back to Home
              </button>
              <button
                onClick={() => window.print()}
                className="px-8 py-3 rounded-lg font-semibold transition-all duration-300 border-2 border-white text-white"
                style={{ backgroundColor: 'transparent' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                }}
              >
                📄 Download Suggestions
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-sm" style={{ color: '#8B7D75' }}>
            💡 These suggestions are AI-generated based on image analysis. Results may vary based on your equipment and conditions.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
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
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

export default Suggestion
