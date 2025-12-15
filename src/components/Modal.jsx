import React from 'react'
import { X } from 'lucide-react'

const Modal = ({ isOpen, onClose }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full animate-fadeIn">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          aria-label="Close modal"
        >
          <X className="w-4 h-4 text-gray-600" />
        </button>

        {/* Content */}
        <div className="pr-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Upload Ogulations
          </h2>
          <p className="text-sm text-gray-600">
            Upload 1 to 5 high-quality product images for best results.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Modal