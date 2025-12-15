// // import React, { useState } from 'react'
// // import { useNavigate } from 'react-router-dom'
// // import { useImageUpload } from '../hooks/useImageUpload'
// // import DragDropZone from '../components/DragDropZone'
// // import Navigation from '../components/Navigation'
// // import Background from '../components/Background'

// // const Home = () => {
// //   const navigate = useNavigate()
// //   const { images, addImages, removeImage, maxImages, canAddMore } = useImageUpload(5)
// //   const [hoveredFeature, setHoveredFeature] = useState(null)

// //   const handleImagesAdded = (newImages) => {
// //     // Create preview URLs for images
// //     const imagesWithPreviews = newImages.map(file => {
// //       if (file instanceof File) {
// //         return {
// //           file: file,
// //           preview: URL.createObjectURL(file),
// //           name: file.name
// //         }
// //       }
// //       return file
// //     })
// //     addImages(imagesWithPreviews)
// //   }

// //   const handleSubmit = () => {
// //     if (images.length > 0) {
// //       navigate('/analyzing', { state: { images } })
// //     }
// //   }

// //   return (
// //     <Background>
// //       <div style={{
// //         width: '100vw',
// //         minHeight: '100vh',
// //         margin: 0,
// //         padding: 0,
// //         display: 'flex',
// //         flexDirection: 'column',
// //         fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", sans-serif'
// //       }}>
// //         {/* Navigation */}
// //         <Navigation />

// //         {/* Main Content */}
// //         <div style={{
// //           flex: 1,
// //           display: 'flex',
// //           flexDirection: 'column',
// //           alignItems: 'center',
// //           padding: '60px 40px',
// //           gap: '48px',
// //           maxWidth: '1400px',
// //           margin: '0 auto',
// //           width: '100%'
// //         }}>
// //           <style>{`
// //             @keyframes pulse {
// //               0%, 100% { transform: scale(1); opacity: 1; }
// //               50% { transform: scale(1.15); opacity: 0.8; }
// //             }
// //             @keyframes slideInUp {
// //               from {
// //                 opacity: 0;
// //                 transform: translateY(40px);
// //               }
// //               to {
// //                 opacity: 1;
// //                 transform: translateY(0);
// //               }
// //             }
// //             @keyframes fadeIn {
// //               from { opacity: 0; }
// //               to { opacity: 1; }
// //             }
// //             @keyframes scaleIn {
// //               from {
// //                 opacity: 0;
// //                 transform: scale(0.9);
// //               }
// //               to {
// //                 opacity: 1;
// //                 transform: scale(1);
// //               }
// //             }
// //           `}</style>

// //           {/* Hero Section */}
// //           <div style={{ 
// //             display: 'flex', 
// //             flexDirection: 'column', 
// //             alignItems: 'center', 
// //             gap: '20px', 
// //             textAlign: 'center',
// //             animation: 'slideInUp 0.8s ease-out'
// //           }}>
// //             <div style={{ 
// //               display: 'flex', 
// //               alignItems: 'center', 
// //               gap: '10px', 
// //               justifyContent: 'center',
// //               animation: 'fadeIn 1s ease-out 0.2s both'
// //             }}>
// //               <div style={{ 
// //                 width: '12px', 
// //                 height: '12px', 
// //                 borderRadius: '50%', 
// //                 background: 'linear-gradient(135deg, #D4A574, #8B6F47)',
// //                 animation: 'pulse 2.5s ease-in-out infinite',
// //                 boxShadow: '0 0 20px rgba(212, 165, 116, 0.5)'
// //               }} />
// //               <span style={{ 
// //                 fontSize: '15px', 
// //                 fontWeight: '600', 
// //                 color: '#8B6F47', 
// //                 letterSpacing: '3px', 
// //                 textTransform: 'uppercase' 
// //               }}>
// //                 Pano AI Studio
// //               </span>
// //             </div>
            
// //             <h1 style={{ 
// //               fontSize: '72px', 
// //               fontWeight: '800', 
// //               background: 'linear-gradient(135deg, #1A1714 0%, #8B6F47 100%)',
// //               WebkitBackgroundClip: 'text',
// //               WebkitTextFillColor: 'transparent',
// //               backgroundClip: 'text',
// //               margin: 0, 
// //               lineHeight: '1.1',
// //               animation: 'slideInUp 0.8s ease-out 0.3s both'
// //             }}>
// //               Transform Your Images
// //             </h1>
            
// //             <p style={{ 
// //               fontSize: '20px', 
// //               color: '#5C4F47', 
// //               margin: 0, 
// //               maxWidth: '650px', 
// //               lineHeight: '1.7',
// //               animation: 'slideInUp 0.8s ease-out 0.4s both'
// //             }}>
// //               Upload your images and let our AI enhance them with intelligent, professional-grade suggestions
// //             </p>
// //           </div>

// //           {/* Upload Zone */}
// //           <div style={{
// //             width: '100%',
// //             maxWidth: '600px',
// //             animation: 'scaleIn 0.8s ease-out 0.5s both'
// //           }}>
// //             <div style={{
// //               padding: '70px 50px',
// //               background: 'rgba(255, 255, 255, 0.6)',
// //               border: '3px dashed rgba(212, 165, 116, 0.4)',
// //               borderRadius: '24px',
// //               transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
// //               backdropFilter: 'blur(20px)',
// //               cursor: canAddMore ? 'pointer' : 'not-allowed',
// //               boxShadow: '0 8px 32px rgba(212, 165, 116, 0.15)',
// //               position: 'relative',
// //               overflow: 'hidden'
// //             }}
// //             onMouseEnter={(e) => {
// //               if (canAddMore) {
// //                 e.currentTarget.style.background = 'rgba(255, 255, 255, 0.8)'
// //                 e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.7)'
// //                 e.currentTarget.style.transform = 'translateY(-4px)'
// //                 e.currentTarget.style.boxShadow = '0 16px 48px rgba(212, 165, 116, 0.25)'
// //               }
// //             }}
// //             onMouseLeave={(e) => {
// //               e.currentTarget.style.background = 'rgba(255, 255, 255, 0.6)'
// //               e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.4)'
// //               e.currentTarget.style.transform = 'translateY(0)'
// //               e.currentTarget.style.boxShadow = '0 8px 32px rgba(212, 165, 116, 0.15)'
// //             }}
// //             >
// //               <DragDropZone onFilesAdded={handleImagesAdded} canAddMore={canAddMore} />
// //             </div>
// //           </div>

// //           {/* Uploaded Images Gallery */}
// //           {images.length > 0 && (
// //             <div style={{
// //               display: 'flex',
// //               flexDirection: 'column',
// //               alignItems: 'center',
// //               gap: '32px',
// //               width: '100%',
// //               maxWidth: '900px',
// //               animation: 'slideInUp 0.6s ease-out'
// //             }}>
// //               {/* Progress Bar */}
// //               <div style={{
// //                 display: 'flex',
// //                 alignItems: 'center',
// //                 gap: '16px',
// //                 width: '100%',
// //                 padding: '0 20px'
// //               }}>
// //                 <div style={{
// //                   flex: 1,
// //                   height: '10px',
// //                   background: 'rgba(212, 165, 116, 0.2)',
// //                   borderRadius: '10px',
// //                   overflow: 'hidden',
// //                   boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
// //                 }}>
// //                   <div style={{
// //                     height: '100%',
// //                     width: `${(images.length / maxImages) * 100}%`,
// //                     background: 'linear-gradient(90deg, #D4A574 0%, #8B6F47 100%)',
// //                     borderRadius: '10px',
// //                     transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
// //                     boxShadow: '0 0 10px rgba(212, 165, 116, 0.5)'
// //                   }} />
// //                 </div>
// //                 <span style={{
// //                   fontSize: '16px',
// //                   fontWeight: '800',
// //                   color: '#D4A574',
// //                   minWidth: '60px',
// //                   textAlign: 'right'
// //                 }}>
// //                   {images.length}/{maxImages}
// //                 </span>
// //               </div>

// //               {/* Images Grid - Professional Gallery */}
// //               <div style={{
// //                 display: 'grid',
// //                 gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
// //                 gap: '24px',
// //                 width: '100%',
// //                 padding: '20px'
// //               }}>
// //                 {images.map((img, idx) => (
// //                   <div
// //                     key={idx}
// //                     style={{
// //                       position: 'relative',
// //                       width: '100%',
// //                       paddingBottom: '100%',
// //                       borderRadius: '16px',
// //                       overflow: 'hidden',
// //                       border: '3px solid rgba(212, 165, 116, 0.3)',
// //                       background: 'rgba(255, 255, 255, 0.9)',
// //                       animation: `scaleIn 0.5s ease-out ${idx * 0.1}s both`,
// //                       transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
// //                       cursor: 'pointer',
// //                       boxShadow: '0 4px 20px rgba(212, 165, 116, 0.2)'
// //                     }}
// //                     onMouseEnter={(e) => {
// //                       e.currentTarget.style.transform = 'scale(1.05) translateY(-8px) rotate(2deg)'
// //                       e.currentTarget.style.boxShadow = '0 20px 40px rgba(212, 165, 116, 0.35)'
// //                       e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.6)'
// //                       e.currentTarget.style.zIndex = '10'
// //                     }}
// //                     onMouseLeave={(e) => {
// //                       e.currentTarget.style.transform = 'scale(1) translateY(0) rotate(0deg)'
// //                       e.currentTarget.style.boxShadow = '0 4px 20px rgba(212, 165, 116, 0.2)'
// //                       e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.3)'
// //                       e.currentTarget.style.zIndex = '1'
// //                     }}
// //                   >
// //                     <div style={{
// //                       position: 'absolute',
// //                       top: 0,
// //                       left: 0,
// //                       right: 0,
// //                       bottom: 0
// //                     }}>
// //                       {img && img.preview ? (
// //                         <>
// //                           <img 
// //                             src={img.preview} 
// //                             alt={img.name || `Image ${idx + 1}`}
// //                             style={{ 
// //                               width: '100%', 
// //                               height: '100%', 
// //                               objectFit: 'cover'
// //                             }} 
// //                           />
// //                           {/* Image Overlay on Hover */}
// //                           <div style={{
// //                             position: 'absolute',
// //                             bottom: 0,
// //                             left: 0,
// //                             right: 0,
// //                             padding: '12px',
// //                             background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
// //                             color: 'white',
// //                             fontSize: '12px',
// //                             fontWeight: '600',
// //                             opacity: 0,
// //                             transition: 'opacity 0.3s ease',
// //                             pointerEvents: 'none'
// //                           }}
// //                           onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
// //                           >
// //                             {img.name ? img.name.substring(0, 20) : `Image ${idx + 1}`}
// //                           </div>
// //                         </>
// //                       ) : (
// //                         <div style={{ 
// //                           width: '100%', 
// //                           height: '100%', 
// //                           display: 'flex', 
// //                           flexDirection: 'column',
// //                           alignItems: 'center', 
// //                           justifyContent: 'center',
// //                           gap: '8px',
// //                           fontSize: '48px',
// //                           background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.1), rgba(160, 130, 109, 0.1))'
// //                         }}>
// //                           📷
// //                           <span style={{ fontSize: '12px', color: '#8B6F47' }}>Loading...</span>
// //                         </div>
// //                       )}
// //                     </div>
                    
// //                     {/* Remove Button */}
// //                     <button
// //                       onClick={(e) => {
// //                         e.stopPropagation()
// //                         removeImage(idx)
// //                       }}
// //                       style={{
// //                         position: 'absolute',
// //                         top: '-10px',
// //                         right: '-10px',
// //                         width: '32px',
// //                         height: '32px',
// //                         borderRadius: '50%',
// //                         background: 'linear-gradient(135deg, #D4A574, #8B6F47)',
// //                         color: 'white',
// //                         border: '3px solid white',
// //                         cursor: 'pointer',
// //                         display: 'flex',
// //                         alignItems: 'center',
// //                         justifyContent: 'center',
// //                         fontSize: '18px',
// //                         fontWeight: 'bold',
// //                         transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
// //                         boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
// //                         zIndex: 20
// //                       }}
// //                       onMouseEnter={(e) => {
// //                         e.currentTarget.style.transform = 'scale(1.3) rotate(90deg)'
// //                         e.currentTarget.style.background = 'linear-gradient(135deg, #8B6F47, #5C4F47)'
// //                       }}
// //                       onMouseLeave={(e) => {
// //                         e.currentTarget.style.transform = 'scale(1) rotate(0deg)'
// //                         e.currentTarget.style.background = 'linear-gradient(135deg, #D4A574, #8B6F47)'
// //                       }}
// //                     >
// //                       ×
// //                     </button>

// //                     {/* Image Number Badge */}
// //                     <div style={{
// //                       position: 'absolute',
// //                       top: '8px',
// //                       left: '8px',
// //                       background: 'rgba(0,0,0,0.6)',
// //                       color: 'white',
// //                       padding: '4px 10px',
// //                       borderRadius: '12px',
// //                       fontSize: '11px',
// //                       fontWeight: '700',
// //                       backdropFilter: 'blur(10px)'
// //                     }}>
// //                       #{idx + 1}
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>

// //               {/* Action Buttons */}
// //               <div style={{
// //                 display: 'flex',
// //                 gap: '20px',
// //                 width: '100%',
// //                 maxWidth: '600px',
// //                 padding: '0 20px',
// //                 animation: 'slideInUp 0.8s ease-out 0.3s both'
// //               }}>
// //                 <button
// //                   onClick={handleSubmit}
// //                   style={{
// //                     flex: 1,
// //                     padding: '20px 40px',
// //                     background: 'linear-gradient(135deg, #D4A574 0%, #8B6F47 100%)',
// //                     color: 'white',
// //                     border: 'none',
// //                     borderRadius: '16px',
// //                     fontSize: '18px',
// //                     fontWeight: '800',
// //                     cursor: 'pointer',
// //                     transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
// //                     boxShadow: '0 12px 32px rgba(212, 165, 116, 0.3)',
// //                     letterSpacing: '1px',
// //                     textTransform: 'uppercase',
// //                     position: 'relative',
// //                     overflow: 'hidden'
// //                   }}
// //                   onMouseEnter={(e) => {
// //                     e.currentTarget.style.transform = 'translateY(-6px)'
// //                     e.currentTarget.style.boxShadow = '0 20px 48px rgba(212, 165, 116, 0.5)'
// //                   }}
// //                   onMouseLeave={(e) => {
// //                     e.currentTarget.style.transform = 'translateY(0)'
// //                     e.currentTarget.style.boxShadow = '0 12px 32px rgba(212, 165, 116, 0.3)'
// //                   }}
// //                 >
// //                   <span style={{ position: 'relative', zIndex: 1 }}>✨ Submit & Analyze</span>
// //                 </button>

// //                 <button
// //                   onClick={() => window.location.reload()}
// //                   style={{
// //                     padding: '20px 40px',
// //                     background: 'rgba(255, 255, 255, 0.8)',
// //                     color: '#8B6F47',
// //                     border: '3px solid rgba(212, 165, 116, 0.5)',
// //                     borderRadius: '16px',
// //                     fontSize: '18px',
// //                     fontWeight: '800',
// //                     cursor: 'pointer',
// //                     transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
// //                     letterSpacing: '1px',
// //                     backdropFilter: 'blur(10px)'
// //                   }}
// //                   onMouseEnter={(e) => {
// //                     e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.9)'
// //                     e.currentTarget.style.background = 'rgba(212, 165, 116, 0.2)'
// //                     e.currentTarget.style.transform = 'translateY(-6px)'
// //                     e.currentTarget.style.boxShadow = '0 12px 32px rgba(212, 165, 116, 0.2)'
// //                   }}
// //                   onMouseLeave={(e) => {
// //                     e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.5)'
// //                     e.currentTarget.style.background = 'rgba(255, 255, 255, 0.8)'
// //                     e.currentTarget.style.transform = 'translateY(0)'
// //                     e.currentTarget.style.boxShadow = 'none'
// //                   }}
// //                 >
// //                   🔄 Clear All
// //                 </button>
// //               </div>
// //             </div>
// //           )}

// //           {/* Features Section - Only when no images */}
// //           {images.length === 0 && (
// //             <div style={{
// //               display: 'grid',
// //               gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
// //               gap: '24px',
// //               width: '100%',
// //               maxWidth: '900px',
// //               marginTop: '40px'
// //             }}>
// //               {[
// //                 { icon: '⚡', title: 'Lightning Fast', desc: 'Instant AI-powered analysis' },
// //                 { icon: '🎯', title: 'Precision', desc: 'Detailed enhancement suggestions' },
// //                 { icon: '🔐', title: 'Secure', desc: 'Private & encrypted processing' },
// //                 { icon: '✨', title: 'Professional', desc: 'Studio-quality results' }
// //               ].map((feature, idx) => (
// //                 <div
// //                   key={idx}
// //                   style={{
// //                     padding: '32px 24px',
// //                     background: hoveredFeature === idx 
// //                       ? 'rgba(212, 165, 116, 0.2)' 
// //                       : 'rgba(255, 255, 255, 0.6)',
// //                     border: '2px solid rgba(212, 165, 116, 0.3)',
// //                     borderRadius: '20px',
// //                     textAlign: 'center',
// //                     transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
// //                     cursor: 'pointer',
// //                     transform: hoveredFeature === idx ? 'translateY(-12px)' : 'translateY(0)',
// //                     animation: `scaleIn 0.6s ease-out ${0.6 + idx * 0.15}s both`,
// //                     backdropFilter: 'blur(10px)',
// //                     boxShadow: hoveredFeature === idx 
// //                       ? '0 20px 40px rgba(212, 165, 116, 0.3)' 
// //                       : '0 4px 20px rgba(212, 165, 116, 0.15)'
// //                   }}
// //                   onMouseEnter={() => setHoveredFeature(idx)}
// //                   onMouseLeave={() => setHoveredFeature(null)}
// //                 >
// //                   <div style={{ 
// //                     fontSize: '48px', 
// //                     marginBottom: '16px',
// //                     transition: 'transform 0.3s ease',
// //                     transform: hoveredFeature === idx ? 'scale(1.2) rotate(10deg)' : 'scale(1)'
// //                   }}>
// //                     {feature.icon}
// //                   </div>
// //                   <h3 style={{ 
// //                     fontSize: '18px', 
// //                     fontWeight: '800', 
// //                     color: '#1A1714', 
// //                     margin: '0 0 8px 0' 
// //                   }}>
// //                     {feature.title}
// //                   </h3>
// //                   <p style={{ 
// //                     fontSize: '14px', 
// //                     color: '#8B7D75', 
// //                     margin: 0,
// //                     lineHeight: '1.5'
// //                   }}>
// //                     {feature.desc}
// //                   </p>
// //                 </div>
// //               ))}
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </Background>
// //   )
// // }

// // export default Home





// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useImageUpload } from '../hooks/useImageUpload'
// import DragDropZone from '../components/DragDropZone'
// import Navigation from '../components/Navigation'
// import Background from '../components/Background'

// const Home = () => {
//   const navigate = useNavigate()
//   const { images, addImages, removeImage, maxImages, canAddMore } = useImageUpload(5)
//   const [hoveredFeature, setHoveredFeature] = useState(null)

//   const handleImagesAdded = (newImages) => {
//     // Create preview URLs for images
//     const imagesWithPreviews = newImages.map(file => {
//       if (file instanceof File) {
//         return {
//           file: file,
//           preview: URL.createObjectURL(file),
//           name: file.name
//         }
//       }
//       return file
//     })
//     addImages(imagesWithPreviews)
//   }

//   const handleSubmit = () => {
//     const isAuthenticated = !!localStorage.getItem('token'); // Placeholder for authentication check (assumes a token is stored on login; adjust based on your actual auth implementation)
//     if (images.length > 0) {
//       if (isAuthenticated) {
//         navigate('/analyzing', { state: { images } })
//       } else {
//         navigate('/signin') // Redirect to sign-in page if not authenticated (assumes '/signin' route exists)
//       }
//     }
//   }

//   return (
//     <Background>
//       <div style={{
//         width: '100vw',
//         minHeight: '100vh',
//         margin: 0,
//         padding: 0,
//         display: 'flex',
//         flexDirection: 'column',
//         fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", sans-serif'
//       }}>
//         {/* Navigation */}
//         <Navigation />

//         {/* Main Content */}
//         <div style={{
//           flex: 1,
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//           padding: '60px 40px',
//           gap: '48px',
//           maxWidth: '1400px',
//           margin: '0 auto',
//           width: '100%'
//         }}>
//           <style>{`
//             @keyframes pulse {
//               0%, 100% { transform: scale(1); opacity: 1; }
//               50% { transform: scale(1.15); opacity: 0.8; }
//             }
//             @keyframes slideInUp {
//               from {
//                 opacity: 0;
//                 transform: translateY(40px);
//               }
//               to {
//                 opacity: 1;
//                 transform: translateY(0);
//               }
//             }
//             @keyframes fadeIn {
//               from { opacity: 0; }
//               to { opacity: 1; }
//             }
//             @keyframes scaleIn {
//               from {
//                 opacity: 0;
//                 transform: scale(0.9);
//               }
//               to {
//                 opacity: 1;
//                 transform: scale(1);
//               }
//             }
//           `}</style>

//           {/* Hero Section */}
//           <div style={{ 
//             display: 'flex', 
//             flexDirection: 'column', 
//             alignItems: 'center', 
//             gap: '20px', 
//             textAlign: 'center',
//             animation: 'slideInUp 0.8s ease-out'
//           }}>
//             <div style={{ 
//               display: 'flex', 
//               alignItems: 'center', 
//               gap: '10px', 
//               justifyContent: 'center',
//               animation: 'fadeIn 1s ease-out 0.2s both'
//             }}>
//               <div style={{ 
//                 width: '12px', 
//                 height: '12px', 
//                 borderRadius: '50%', 
//                 background: 'linear-gradient(135deg, #D4A574, #8B6F47)',
//                 animation: 'pulse 2.5s ease-in-out infinite',
//                 boxShadow: '0 0 20px rgba(212, 165, 116, 0.5)'
//               }} />
//               <span style={{ 
//                 fontSize: '15px', 
//                 fontWeight: '600', 
//                 color: '#8B6F47', 
//                 letterSpacing: '3px', 
//                 textTransform: 'uppercase' 
//               }}>
//                 Pano AI Studio
//               </span>
//             </div>
            
//             <h1 style={{ 
//               fontSize: '72px', 
//               fontWeight: '800', 
//               background: 'linear-gradient(135deg, #1A1714 0%, #8B6F47 100%)',
//               WebkitBackgroundClip: 'text',
//               WebkitTextFillColor: 'transparent',
//               backgroundClip: 'text',
//               margin: 0, 
//               lineHeight: '1.1',
//               animation: 'slideInUp 0.8s ease-out 0.3s both'
//             }}>
//               Transform Your Images
//             </h1>
            
//             <p style={{ 
//               fontSize: '20px', 
//               color: '#5C4F47', 
//               margin: 0, 
//               maxWidth: '650px', 
//               lineHeight: '1.7',
//               animation: 'slideInUp 0.8s ease-out 0.4s both'
//             }}>
//               Upload your images and let our AI enhance them with intelligent, professional-grade suggestions
//             </p>
//           </div>

//           {/* Upload Zone */}
//           <div style={{
//             width: '100%',
//             maxWidth: '600px',
//             animation: 'scaleIn 0.8s ease-out 0.5s both'
//           }}>
//             <div style={{
//               padding: '70px 50px',
//               background: 'rgba(255, 255, 255, 0.6)',
//               border: '3px dashed rgba(212, 165, 116, 0.4)',
//               borderRadius: '24px',
//               transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
//               backdropFilter: 'blur(20px)',
//               cursor: canAddMore ? 'pointer' : 'not-allowed',
//               boxShadow: '0 8px 32px rgba(212, 165, 116, 0.15)',
//               position: 'relative',
//               overflow: 'hidden'
//             }}
//             onMouseEnter={(e) => {
//               if (canAddMore) {
//                 e.currentTarget.style.background = 'rgba(255, 255, 255, 0.8)'
//                 e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.7)'
//                 e.currentTarget.style.transform = 'translateY(-4px)'
//                 e.currentTarget.style.boxShadow = '0 16px 48px rgba(212, 165, 116, 0.25)'
//               }
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.background = 'rgba(255, 255, 255, 0.6)'
//               e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.4)'
//               e.currentTarget.style.transform = 'translateY(0)'
//               e.currentTarget.style.boxShadow = '0 8px 32px rgba(212, 165, 116, 0.15)'
//             }}
//             >
//               <DragDropZone onFilesAdded={handleImagesAdded} canAddMore={canAddMore} />
//             </div>
//           </div>

//           {/* Uploaded Images Gallery */}
//           {images.length > 0 && (
//             <div style={{
//               display: 'flex',
//               flexDirection: 'column',
//               alignItems: 'center',
//               gap: '32px',
//               width: '100%',
//               maxWidth: '900px',
//               animation: 'slideInUp 0.6s ease-out'
//             }}>
//               {/* Progress Bar */}
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '16px',
//                 width: '100%',
//                 padding: '0 20px'
//               }}>
//                 <div style={{
//                   flex: 1,
//                   height: '10px',
//                   background: 'rgba(212, 165, 116, 0.2)',
//                   borderRadius: '10px',
//                   overflow: 'hidden',
//                   boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
//                 }}>
//                   <div style={{
//                     height: '100%',
//                     width: `${(images.length / maxImages) * 100}%`,
//                     background: 'linear-gradient(90deg, #D4A574 0%, #8B6F47 100%)',
//                     borderRadius: '10px',
//                     transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
//                     boxShadow: '0 0 10px rgba(212, 165, 116, 0.5)'
//                   }} />
//                 </div>
//                 <span style={{
//                   fontSize: '16px',
//                   fontWeight: '800',
//                   color: '#D4A574',
//                   minWidth: '60px',
//                   textAlign: 'right'
//                 }}>
//                   {images.length}/{maxImages}
//                 </span>
//               </div>

//               {/* Images Grid - Professional Gallery */}
//               <div style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
//                 gap: '24px',
//                 width: '100%',
//                 padding: '20px'
//               }}>
//                 {images.map((img, idx) => (
//                   <div
//                     key={idx}
//                     style={{
//                       position: 'relative',
//                       width: '100%',
//                       paddingBottom: '100%',
//                       borderRadius: '16px',
//                       overflow: 'hidden',
//                       border: '3px solid rgba(212, 165, 116, 0.3)',
//                       background: 'rgba(255, 255, 255, 0.9)',
//                       animation: `scaleIn 0.5s ease-out ${idx * 0.1}s both`,
//                       transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
//                       cursor: 'pointer',
//                       boxShadow: '0 4px 20px rgba(212, 165, 116, 0.2)'
//                     }}
//                     onMouseEnter={(e) => {
//                       e.currentTarget.style.transform = 'scale(1.05) translateY(-8px) rotate(2deg)'
//                       e.currentTarget.style.boxShadow = '0 20px 40px rgba(212, 165, 116, 0.35)'
//                       e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.6)'
//                       e.currentTarget.style.zIndex = '10'
//                     }}
//                     onMouseLeave={(e) => {
//                       e.currentTarget.style.transform = 'scale(1) translateY(0) rotate(0deg)'
//                       e.currentTarget.style.boxShadow = '0 4px 20px rgba(212, 165, 116, 0.2)'
//                       e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.3)'
//                       e.currentTarget.style.zIndex = '1'
//                     }}
//                   >
//                     <div style={{
//                       position: 'absolute',
//                       top: 0,
//                       left: 0,
//                       right: 0,
//                       bottom: 0
//                     }}>
//                       {img && img.preview ? (
//                         <>
//                           <img 
//                             src={img.preview} 
//                             alt={img.name || `Image ${idx + 1}`}
//                             style={{ 
//                               width: '100%', 
//                               height: '100%', 
//                               objectFit: 'cover'
//                             }} 
//                           />
//                           {/* Image Overlay on Hover */}
//                           <div style={{
//                             position: 'absolute',
//                             bottom: 0,
//                             left: 0,
//                             right: 0,
//                             padding: '12px',
//                             background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
//                             color: 'white',
//                             fontSize: '12px',
//                             fontWeight: '600',
//                             opacity: 0,
//                             transition: 'opacity 0.3s ease',
//                             pointerEvents: 'none'
//                           }}
//                           onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
//                           >
//                             {img.name ? img.name.substring(0, 20) : `Image ${idx + 1}`}
//                           </div>
//                         </>
//                       ) : (
//                         <div style={{ 
//                           width: '100%', 
//                           height: '100%', 
//                           display: 'flex', 
//                           flexDirection: 'column',
//                           alignItems: 'center', 
//                           justifyContent: 'center',
//                           gap: '8px',
//                           fontSize: '48px',
//                           background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.1), rgba(160, 130, 109, 0.1))'
//                         }}>
//                           📷
//                           <span style={{ fontSize: '12px', color: '#8B6F47' }}>Loading...</span>
//                         </div>
//                       )}
//                     </div>
                    
//                     {/* Remove Button */}
//                     <button
//                       onClick={(e) => {
//                         e.stopPropagation()
//                         removeImage(idx)
//                       }}
//                       style={{
//                         position: 'absolute',
//                         top: '-10px',
//                         right: '-10px',
//                         width: '32px',
//                         height: '32px',
//                         borderRadius: '50%',
//                         background: 'linear-gradient(135deg, #D4A574, #8B6F47)',
//                         color: 'white',
//                         border: '3px solid white',
//                         cursor: 'pointer',
//                         display: 'flex',
//                         alignItems: 'center',
//                         justifyContent: 'center',
//                         fontSize: '18px',
//                         fontWeight: 'bold',
//                         transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
//                         boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
//                         zIndex: 20
//                       }}
//                       onMouseEnter={(e) => {
//                         e.currentTarget.style.transform = 'scale(1.3) rotate(90deg)'
//                         e.currentTarget.style.background = 'linear-gradient(135deg, #8B6F47, #5C4F47)'
//                       }}
//                       onMouseLeave={(e) => {
//                         e.currentTarget.style.transform = 'scale(1) rotate(0deg)'
//                         e.currentTarget.style.background = 'linear-gradient(135deg, #D4A574, #8B6F47)'
//                       }}
//                     >
//                       ×
//                     </button>

//                     {/* Image Number Badge */}
//                     <div style={{
//                       position: 'absolute',
//                       top: '8px',
//                       left: '8px',
//                       background: 'rgba(0,0,0,0.6)',
//                       color: 'white',
//                       padding: '4px 10px',
//                       borderRadius: '12px',
//                       fontSize: '11px',
//                       fontWeight: '700',
//                       backdropFilter: 'blur(10px)'
//                     }}>
//                       #{idx + 1}
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Action Buttons */}
//               <div style={{
//                 display: 'flex',
//                 gap: '20px',
//                 width: '100%',
//                 maxWidth: '600px',
//                 padding: '0 20px',
//                 animation: 'slideInUp 0.8s ease-out 0.3s both'
//               }}>
//                 <button
//                   onClick={handleSubmit}
//                   style={{
//                     flex: 1,
//                     padding: '20px 40px',
//                     background: 'linear-gradient(135deg, #D4A574 0%, #8B6F47 100%)',
//                     color: 'white',
//                     border: 'none',
//                     borderRadius: '16px',
//                     fontSize: '18px',
//                     fontWeight: '800',
//                     cursor: 'pointer',
//                     transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
//                     boxShadow: '0 12px 32px rgba(212, 165, 116, 0.3)',
//                     letterSpacing: '1px',
//                     textTransform: 'uppercase',
//                     position: 'relative',
//                     overflow: 'hidden',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     gap: '8px'
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.transform = 'translateY(-6px)'
//                     e.currentTarget.style.boxShadow = '0 20px 48px rgba(212, 165, 116, 0.5)'
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.transform = 'translateY(0)'
//                     e.currentTarget.style.boxShadow = '0 12px 32px rgba(212, 165, 116, 0.3)'
//                   }}
//                 >
//                   <span style={{ position: 'relative', zIndex: 1 }}>✨ Submit & Analyze</span>
//                   <span style={{ position: 'relative', zIndex: 1, fontSize: '1.25rem' }}>→</span> {/* Added arrow icon for submit button */}
//                 </button>

//                 <button
//                   onClick={() => window.location.reload()}
//                   style={{
//                     padding: '20px 40px',
//                     background: 'rgba(255, 255, 255, 0.8)',
//                     color: '#8B6F47',
//                     border: '3px solid rgba(212, 165, 116, 0.5)',
//                     borderRadius: '16px',
//                     fontSize: '18px',
//                     fontWeight: '800',
//                     cursor: 'pointer',
//                     transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
//                     letterSpacing: '1px',
//                     backdropFilter: 'blur(10px)'
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.9)'
//                     e.currentTarget.style.background = 'rgba(212, 165, 116, 0.2)'
//                     e.currentTarget.style.transform = 'translateY(-6px)'
//                     e.currentTarget.style.boxShadow = '0 12px 32px rgba(212, 165, 116, 0.2)'
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.5)'
//                     e.currentTarget.style.background = 'rgba(255, 255, 255, 0.8)'
//                     e.currentTarget.style.transform = 'translateY(0)'
//                     e.currentTarget.style.boxShadow = 'none'
//                   }}
//                 >
//                   🔄 Clear All
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* Features Section - Only when no images */}
//           {images.length === 0 && (
//             <div style={{
//               display: 'grid',
//               gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
//               gap: '24px',
//               width: '100%',
//               maxWidth: '900px',
//               marginTop: '40px'
//             }}>
//               {[
//                 { icon: '⚡', title: 'Lightning Fast', desc: 'Instant AI-powered analysis' },
//                 { icon: '🎯', title: 'Precision', desc: 'Detailed enhancement suggestions' },
//                 { icon: '🔐', title: 'Secure', desc: 'Private & encrypted processing' },
//                 { icon: '✨', title: 'Professional', desc: 'Studio-quality results' }
//               ].map((feature, idx) => (
//                 <div
//                   key={idx}
//                   style={{
//                     padding: '32px 24px',
//                     background: hoveredFeature === idx 
//                       ? 'rgba(212, 165, 116, 0.2)' 
//                       : 'rgba(255, 255, 255, 0.6)',
//                     border: '2px solid rgba(212, 165, 116, 0.3)',
//                     borderRadius: '20px',
//                     textAlign: 'center',
//                     transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
//                     cursor: 'pointer',
//                     transform: hoveredFeature === idx ? 'translateY(-12px)' : 'translateY(0)',
//                     animation: `scaleIn 0.6s ease-out ${0.6 + idx * 0.15}s both`,
//                     backdropFilter: 'blur(10px)',
//                     boxShadow: hoveredFeature === idx 
//                       ? '0 20px 40px rgba(212, 165, 116, 0.3)' 
//                       : '0 4px 20px rgba(212, 165, 116, 0.15)'
//                   }}
//                   onMouseEnter={() => setHoveredFeature(idx)}
//                   onMouseLeave={() => setHoveredFeature(null)}
//                 >
//                   <div style={{ 
//                     fontSize: '48px', 
//                     marginBottom: '16px',
//                     transition: 'transform 0.3s ease',
//                     transform: hoveredFeature === idx ? 'scale(1.2) rotate(10deg)' : 'scale(1)'
//                   }}>
//                     {feature.icon}
//                   </div>
//                   <h3 style={{ 
//                     fontSize: '18px', 
//                     fontWeight: '800', 
//                     color: '#1A1714', 
//                     margin: '0 0 8px 0' 
//                   }}>
//                     {feature.title}
//                   </h3>
//                   <p style={{ 
//                     fontSize: '14px', 
//                     color: '#8B7D75', 
//                     margin: 0,
//                     lineHeight: '1.5'
//                   }}>
//                     {feature.desc}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </Background>
//   )
// }

// export default Home


import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useImageUpload } from '../hooks/useImageUpload'
import DragDropZone from '../components/DragDropZone'
import Navigation from '../components/Navigation'
import Background from '../components/Background'

const Home = () => {
  const navigate = useNavigate()
  const { images, addImages, removeImage, maxImages, canAddMore } = useImageUpload(5)
  const [hoveredFeature, setHoveredFeature] = useState(null)

  const handleImagesAdded = (newImages) => {
    // Pass files directly to the hook - it will handle preview URL creation
    addImages(newImages)
  }

  const handleSubmit = () => {
    const isAuthenticated = !!localStorage.getItem('token'); // Check if user is logged in
    if (images.length > 0) {
      if (isAuthenticated) {
        navigate('/analyzing', { state: { images } })
      } else {
        navigate('/signup') // Redirect to signup page if not authenticated
      }
    }
  }

  return (
    <Background>
      <div style={{
        width: '100vw',
        minHeight: '100vh',
        margin: 0,
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", sans-serif'
      }}>
        {/* Navigation */}
        <Navigation />

        {/* Main Content */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '60px 40px',
          gap: '48px',
          maxWidth: '1400px',
          margin: '0 auto',
          width: '100%'
        }}>
          <style>{`
            @keyframes pulse {
              0%, 100% { transform: scale(1); opacity: 1; }
              50% { transform: scale(1.15); opacity: 0.8; }
            }
            @keyframes slideInUp {
              from {
                opacity: 0;
                transform: translateY(40px);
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
            @keyframes scaleIn {
              from {
                opacity: 0;
                transform: scale(0.9);
              }
              to {
                opacity: 1;
                transform: scale(1);
              }
            }
          `}</style>

          {/* Hero Section */}
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            gap: '20px', 
            textAlign: 'center',
            animation: 'slideInUp 0.8s ease-out'
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px', 
              justifyContent: 'center',
              animation: 'fadeIn 1s ease-out 0.2s both'
            }}>
              <div style={{ 
                width: '12px', 
                height: '12px', 
                borderRadius: '50%', 
                background: 'linear-gradient(135deg, #D4A574, #8B6F47)',
                animation: 'pulse 2.5s ease-in-out infinite',
                boxShadow: '0 0 20px rgba(212, 165, 116, 0.5)'
              }} />
              <span style={{ 
                fontSize: '15px', 
                fontWeight: '600', 
                color: '#8B6F47', 
                letterSpacing: '3px', 
                textTransform: 'uppercase' 
              }}>
                Pano AI Studio
              </span>
            </div>
            
            <h1 style={{ 
              fontSize: '72px', 
              fontWeight: '800', 
              background: 'linear-gradient(135deg, #1A1714 0%, #8B6F47 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              margin: 0, 
              lineHeight: '1.1',
              animation: 'slideInUp 0.8s ease-out 0.3s both'
            }}>
              Transform Your Images
            </h1>
            
            <p style={{ 
              fontSize: '20px', 
              color: '#5C4F47', 
              margin: 0, 
              maxWidth: '650px', 
              lineHeight: '1.7',
              animation: 'slideInUp 0.8s ease-out 0.4s both'
            }}>
              Upload your images and let our AI enhance them with intelligent, professional-grade suggestions
            </p>
          </div>

          {/* Upload Zone */}
          <div style={{
            width: '100%',
            maxWidth: '600px',
            animation: 'scaleIn 0.8s ease-out 0.5s both'
          }}>
            <div style={{
              padding: '70px 50px',
              background: 'rgba(255, 255, 255, 0.6)',
              border: '3px dashed rgba(212, 165, 116, 0.4)',
              borderRadius: '24px',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              backdropFilter: 'blur(20px)',
              cursor: canAddMore ? 'pointer' : 'not-allowed',
              boxShadow: '0 8px 32px rgba(212, 165, 116, 0.15)',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              if (canAddMore) {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.8)'
                e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.7)'
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 16px 48px rgba(212, 165, 116, 0.25)'
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.6)'
              e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.4)'
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(212, 165, 116, 0.15)'
            }}
            >
              <DragDropZone 
                onFilesSelected={handleImagesAdded} 
                disabled={!canAddMore} 
                maxFiles={maxImages} 
              />
            </div>
          </div>

          {/* Uploaded Images Gallery */}
          {images.length > 0 && (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '32px',
              width: '100%',
              maxWidth: '900px',
              animation: 'slideInUp 0.6s ease-out'
            }}>
              {/* Progress Bar */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                width: '100%',
                padding: '0 20px'
              }}>
                <div style={{
                  flex: 1,
                  height: '10px',
                  background: 'rgba(212, 165, 116, 0.2)',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
                }}>
                  <div style={{
                    height: '100%',
                    width: `${(images.length / maxImages) * 100}%`,
                    background: 'linear-gradient(90deg, #D4A574 0%, #8B6F47 100%)',
                    borderRadius: '10px',
                    transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: '0 0 10px rgba(212, 165, 116, 0.5)'
                  }} />
                </div>
                <span style={{
                  fontSize: '16px',
                  fontWeight: '800',
                  color: '#D4A574',
                  minWidth: '60px',
                  textAlign: 'right'
                }}>
                  {images.length}/{maxImages}
                </span>
              </div>

              {/* Images Grid - Professional Gallery */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                gap: '24px',
                width: '100%',
                padding: '20px'
              }}>
                {images.map((img, idx) => (
                  <div
                    key={idx}
                    style={{
                      position: 'relative',
                      width: '100%',
                      paddingBottom: '100%',
                      borderRadius: '16px',
                      overflow: 'hidden',
                      border: '3px solid rgba(212, 165, 116, 0.3)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      animation: `scaleIn 0.5s ease-out ${idx * 0.1}s both`,
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      cursor: 'pointer',
                      boxShadow: '0 4px 20px rgba(212, 165, 116, 0.2)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05) translateY(-8px) rotate(2deg)'
                      e.currentTarget.style.boxShadow = '0 20px 40px rgba(212, 165, 116, 0.35)'
                      e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.6)'
                      e.currentTarget.style.zIndex = '10'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1) translateY(0) rotate(0deg)'
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(212, 165, 116, 0.2)'
                      e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.3)'
                      e.currentTarget.style.zIndex = '1'
                    }}
                  >
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0
                    }}>
                      {img && img.preview ? (
                        <>
                          <img 
                            src={img.preview} 
                            alt={img.name || `Image ${idx + 1}`}
                            style={{ 
                              width: '100%', 
                              height: '100%', 
                              objectFit: 'cover'
                            }} 
                          />
                          {/* Image Overlay on Hover */}
                          <div style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            padding: '12px',
                            background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
                            color: 'white',
                            fontSize: '12px',
                            fontWeight: '600',
                            opacity: 0,
                            transition: 'opacity 0.3s ease',
                            pointerEvents: 'none'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                          >
                            {img.name ? img.name.substring(0, 20) : `Image ${idx + 1}`}
                          </div>
                        </>
                      ) : (
                        <div style={{ 
                          width: '100%', 
                          height: '100%', 
                          display: 'flex', 
                          flexDirection: 'column',
                          alignItems: 'center', 
                          justifyContent: 'center',
                          gap: '8px',
                          fontSize: '48px',
                          background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.1), rgba(160, 130, 109, 0.1))'
                        }}>
                          📷
                          <span style={{ fontSize: '12px', color: '#8B6F47' }}>Loading...</span>
                        </div>
                      )}
                    </div>
                    
                    {/* Remove Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        removeImage(idx)
                      }}
                      style={{
                        position: 'absolute',
                        top: '-10px',
                        right: '-10px',
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #D4A574, #8B6F47)',
                        color: 'white',
                        border: '3px solid white',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '18px',
                        fontWeight: 'bold',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                        zIndex: 20
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.3) rotate(90deg)'
                        e.currentTarget.style.background = 'linear-gradient(135deg, #8B6F47, #5C4F47)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1) rotate(0deg)'
                        e.currentTarget.style.background = 'linear-gradient(135deg, #D4A574, #8B6F47)'
                      }}
                    >
                      ×
                    </button>

                    {/* Image Number Badge */}
                    <div style={{
                      position: 'absolute',
                      top: '8px',
                      left: '8px',
                      background: 'rgba(0,0,0,0.6)',
                      color: 'white',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: '700',
                      backdropFilter: 'blur(10px)'
                    }}>
                      #{idx + 1}
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div style={{
                display: 'flex',
                gap: '20px',
                width: '100%',
                maxWidth: '600px',
                padding: '0 20px',
                animation: 'slideInUp 0.8s ease-out 0.3s both'
              }}>
                <button
                  onClick={handleSubmit}
                  style={{
                    flex: 1,
                    padding: '20px 40px',
                    background: 'linear-gradient(135deg, #D4A574 0%, #8B6F47 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '16px',
                    fontSize: '18px',
                    fontWeight: '800',
                    cursor: 'pointer',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: '0 12px 32px rgba(212, 165, 116, 0.3)',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)'
                    e.currentTarget.style.boxShadow = '0 20px 48px rgba(212, 165, 116, 0.5)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = '0 12px 32px rgba(212, 165, 116, 0.3)'
                  }}
                >
                  <span style={{ position: 'relative', zIndex: 1 }}>✨ Submit & Analyze</span>
                  <span style={{ position: 'relative', zIndex: 1, fontSize: '1.25rem' }}>→</span> {/* Added arrow icon for submit button */}
                </button>

                <button
                  onClick={() => window.location.reload()}
                  style={{
                    padding: '20px 40px',
                    background: 'rgba(255, 255, 255, 0.8)',
                    color: '#8B6F47',
                    border: '3px solid rgba(212, 165, 116, 0.5)',
                    borderRadius: '16px',
                    fontSize: '18px',
                    fontWeight: '800',
                    cursor: 'pointer',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    letterSpacing: '1px',
                    backdropFilter: 'blur(10px)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.9)'
                    e.currentTarget.style.background = 'rgba(212, 165, 116, 0.2)'
                    e.currentTarget.style.transform = 'translateY(-6px)'
                    e.currentTarget.style.boxShadow = '0 12px 32px rgba(212, 165, 116, 0.2)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.5)'
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.8)'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  🔄 Clear All
                </button>
              </div>
            </div>
          )}

          {/* Features Section - Only when no images */}
          {images.length === 0 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '24px',
              width: '100%',
              maxWidth: '900px',
              marginTop: '40px'
            }}>
              {[
                { icon: '⚡', title: 'Lightning Fast', desc: 'Instant AI-powered analysis' },
                { icon: '🎯', title: 'Precision', desc: 'Detailed enhancement suggestions' },
                { icon: '🔐', title: 'Secure', desc: 'Private & encrypted processing' },
                { icon: '✨', title: 'Professional', desc: 'Studio-quality results' }
              ].map((feature, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '32px 24px',
                    background: hoveredFeature === idx 
                      ? 'rgba(212, 165, 116, 0.2)' 
                      : 'rgba(255, 255, 255, 0.6)',
                    border: '2px solid rgba(212, 165, 116, 0.3)',
                    borderRadius: '20px',
                    textAlign: 'center',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    cursor: 'pointer',
                    transform: hoveredFeature === idx ? 'translateY(-12px)' : 'translateY(0)',
                    animation: `scaleIn 0.6s ease-out ${0.6 + idx * 0.15}s both`,
                    backdropFilter: 'blur(10px)',
                    boxShadow: hoveredFeature === idx 
                      ? '0 20px 40px rgba(212, 165, 116, 0.3)' 
                      : '0 4px 20px rgba(212, 165, 116, 0.15)'
                  }}
                  onMouseEnter={() => setHoveredFeature(idx)}
                  onMouseLeave={() => setHoveredFeature(null)}
                >
                  <div style={{ 
                    fontSize: '48px', 
                    marginBottom: '16px',
                    transition: 'transform 0.3s ease',
                    transform: hoveredFeature === idx ? 'scale(1.2) rotate(10deg)' : 'scale(1)'
                  }}>
                    {feature.icon}
                  </div>
                  <h3 style={{ 
                    fontSize: '18px', 
                    fontWeight: '800', 
                    color: '#1A1714', 
                    margin: '0 0 8px 0' 
                  }}>
                    {feature.title}
                  </h3>
                  <p style={{ 
                    fontSize: '14px', 
                    color: '#8B7D75', 
                    margin: 0,
                    lineHeight: '1.5'
                  }}>
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Background>
  )
}

export default Home