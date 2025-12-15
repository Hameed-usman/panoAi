import React from 'react'
import { useLocation, Link } from 'react-router-dom'

const Navigation = () => {
  const location = useLocation()

  return (
    <nav style={{
      background: 'linear-gradient(to right, rgba(139, 111, 71, 0.5), rgba(160, 130, 109, 0.5))',
      backdropFilter: 'blur(12px)',
      position: 'sticky',
      top: '1rem',
      zIndex: 50,
      boxShadow: '0 1px 3px 0 rgba(139, 111, 71, 0.1)',
      borderRadius: '2rem',
      overflow: 'hidden',
      maxWidth: '1280px',
      width: 'calc(100% - 2rem)', // Ensures space on left/right sides even on smaller screens (1rem each side)
      marginLeft: 'auto',
      marginRight: 'auto'
    }}>
      <div style={{
        paddingLeft: '1.5rem', // Slightly increased padding for a more spacious feel
        paddingRight: '1.5rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '72px' // Increased height from 64px to 72px for a more professional, balanced look
        }}>
          {/* Logo */}
          <div style={{
            fontSize: '1.75rem', // Slightly larger logo for better visibility and professionalism
            fontWeight: '700',
            background: 'linear-gradient(to right, #8B6F47, #A0826D)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            PanoAI
          </div>

          {/* Get Started Button */}
         <Link to="/signup">
      <button
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.875rem 1.75rem",
          fontSize: "1rem",
          fontWeight: "600",
          color: "#FFFFFF",
          background: "linear-gradient(to right, #8B6F47, #A0826D)",
          border: "none",
          borderRadius: "9999px",
          cursor: "pointer",
          transition: "all 0.3s ease",
          boxShadow: "0 4px 6px rgba(139, 111, 71, 0.2)"
        }}
      >
        Get Started →
      </button>
    </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navigation