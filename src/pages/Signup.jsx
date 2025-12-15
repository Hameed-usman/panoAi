// Signup.jsx
import React, { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isFormValid = () => {
    return email.includes('@') && password.length >= 6 && password === confirmPassword && agreeTerms;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid()) return;
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Save token to localStorage to indicate user is logged in
    const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('token', token);
    localStorage.setItem('userEmail', email);
    
    console.log('Signed up with:', { email, password });
    setIsSubmitting(false);
    
    // Redirect to home page after successful signup
    navigate('/');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #FAFAF8 0%, #FAF7F2 50%, #EBE8E2 100%)',
      padding: '1rem',
    }}>
      <div style={{
        maxWidth: '28rem',
        width: '100%',
        background: 'rgba(255, 255, 255, 0.9)',
        borderRadius: '1.5rem',
        boxShadow: '0 10px 30px rgba(139, 111, 71, 0.1)',
        overflow: 'hidden',
        border: '1px solid rgba(212, 165, 116, 0.2)',
        backdropFilter: 'blur(10px)',
      }}>
        <div style={{ padding: '2.5rem' }}>
          {/* Logo */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '2rem',
          }}>
            <div style={{
              fontSize: '2.25rem',
              fontWeight: '800',
              background: 'linear-gradient(to right, #8B6F47, #A0826D)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 2px 4px rgba(139, 111, 71, 0.1)',
            }}>
              PanoAI
            </div>
          </div>

          {/* Header */}
          <div style={{
            textAlign: 'center',
            marginBottom: '2rem',
          }}>
            <h1 style={{
              fontSize: '1.875rem',
              fontWeight: 'bold',
              color: '#1A1714',
              marginBottom: '0.5rem',
            }}>Create Account</h1>
            <p style={{
              fontSize: '0.875rem',
              color: '#5C4F47',
            }}>Join us and start transforming your images</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Email Input */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: '#5C4F47',
                marginBottom: '0.5rem',
              }}>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.75rem',
                  border: '1px solid #EBE8E2',
                  background: 'white',
                  color: '#1A1714',
                  fontSize: '0.875rem',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 4px rgba(139, 111, 71, 0.05)',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#8B6F47';
                  e.target.style.boxShadow = '0 4px 8px rgba(139, 111, 71, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#EBE8E2';
                  e.target.style.boxShadow = '0 2px 4px rgba(139, 111, 71, 0.05)';
                }}
              />
            </div>

            {/* Password Input */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: '#5C4F47',
                marginBottom: '0.5rem',
              }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: '0.75rem',
                    border: '1px solid #EBE8E2',
                    background: 'white',
                    color: '#1A1714',
                    fontSize: '0.875rem',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 4px rgba(139, 111, 71, 0.05)',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#8B6F47';
                    e.target.style.boxShadow = '0 4px 8px rgba(139, 111, 71, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#EBE8E2';
                    e.target.style.boxShadow = '0 2px 4px rgba(139, 111, 71, 0.05)';
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#8B7D75',
                    fontSize: '1rem',
                  }}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* Confirm Password Input */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: '#5C4F47',
                marginBottom: '0.5rem',
              }}>Confirm Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: '0.75rem',
                    border: '1px solid #EBE8E2',
                    background: 'white',
                    color: '#1A1714',
                    fontSize: '0.875rem',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 4px rgba(139, 111, 71, 0.05)',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#8B6F47';
                    e.target.style.boxShadow = '0 4px 8px rgba(139, 111, 71, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#EBE8E2';
                    e.target.style.boxShadow = '0 2px 4px rgba(139, 111, 71, 0.05)';
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#8B7D75',
                    fontSize: '1rem',
                  }}
                >
                  {showConfirmPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* Terms Checkbox */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
              <input
                type="checkbox"
                id="terms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                style={{
                  accentColor: '#8B6F47',
                  cursor: 'pointer',
                }}
              />
              <label htmlFor="terms" style={{ color: '#5C4F47', cursor: 'pointer' }}>
                I agree to the <Link to="/terms" style={{ color: '#8B6F47' }}>Terms</Link> and <Link to="/privacy" style={{ color: '#8B6F47' }}>Privacy Policy</Link>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!isFormValid() || isSubmitting}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '0.75rem',
                background: 'linear-gradient(to right, #8B6F47, #A0826D)',
                color: 'white',
                fontWeight: '600',
                fontSize: '1rem',
                border: 'none',
                cursor: isFormValid() && !isSubmitting ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 8px rgba(139, 111, 71, 0.2)',
                opacity: isFormValid() && !isSubmitting ? 1 : 0.7,
              }}
              onMouseEnter={(e) => {
                if (isFormValid() && !isSubmitting) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 12px rgba(139, 111, 71, 0.3)';
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 8px rgba(139, 111, 71, 0.2)';
              }}
            >
              {isSubmitting ? 'Signing Up...' : 'Sign Up'}
            </button>
          </form>

          {/* Divider */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            margin: '1.5rem 0',
            color: '#8B7D75',
            fontSize: '0.875rem',
          }}>
            <div style={{ flex: 1, height: '1px', background: '#EBE8E2' }} />
            Or sign up with
            <div style={{ flex: 1, height: '1px', background: '#EBE8E2' }} />
          </div>

          {/* Google Button */}
          <button
            onClick={() => console.log('Google sign up')}
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: '0.75rem',
              border: '1px solid #EBE8E2',
              background: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              color: '#1A1714',
              fontWeight: '500',
              fontSize: '0.875rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 4px rgba(139, 111, 71, 0.05)',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#FAF7F2';
              e.target.style.boxShadow = '0 4px 8px rgba(139, 111, 71, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'white';
              e.target.style.boxShadow = '0 2px 4px rgba(139, 111, 71, 0.05)';
            }}
          >
            <FcGoogle size={20} />
            Sign up with Google
          </button>

          {/* Login Link */}
          <p style={{
            textAlign: 'center',
            marginTop: '1.5rem',
            fontSize: '0.875rem',
            color: '#5C4F47',
          }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#8B6F47', fontWeight: '500', textDecoration: 'none' }}>Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;