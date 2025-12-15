import React, { useState } from 'react'
import DragDropZone from './DragDropZone'
import ImageThumbnail from './ImageThumbnail'
import GenerateButton from './GenerateButton'
import Modal from './Modal'
import { useImageUpload } from '../hooks/useImageUpload'

const UploadCard = () => {
  const [showModal, setShowModal] = useState(true)
  const { images, addImages, removeImage, maxImages } = useImageUpload(5)

  const emptySlots = Math.max(0, 3 - images.length)

  return (
    <>
      {/* Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} />

      {/* Main Upload Card */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-warm-lg glow-orange p-8 md:p-10 transition-all duration-300 hover:shadow-warm-lg">
          
          {/* Drag & Drop Zone */}
          <DragDropZone onFilesSelected={addImages} disabled={images.length >= maxImages} />

          {/* Thumbnails Grid */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            {/* Uploaded images */}
            {images.map((image) => (
              <ImageThumbnail
                key={image.id}
                image={image}
                onRemove={() => removeImage(image.id)}
              />
            ))}

            {/* Empty slots */}
            {images.length < maxImages && emptySlots > 0 && (
              Array.from({ length: emptySlots }).map((_, idx) => (
                <div
                  key={`empty-${idx}`}
                  className="aspect-square rounded-2xl border-2 border-dashed border-gray-300 bg-warmBeige-50 flex items-center justify-center transition-all duration-200 hover:border-warmOrange-400 hover:bg-warmBeige-100 cursor-pointer group"
                  onClick={() => document.getElementById('file-input')?.click()}
                >
                  <div className="text-center">
                    <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gray-200 group-hover:bg-warmOrange-100 flex items-center justify-center transition-colors">
                      <svg className="w-5 h-5 text-gray-400 group-hover:text-warmOrange-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Image count indicator */}
          {images.length > 0 && (
            <p className="mt-4 text-center text-sm text-gray-500">
              {images.length} of {maxImages} images uploaded
            </p>
          )}

          {/* Generate Button */}
          <div className="mt-8">
            <GenerateButton disabled={images.length === 0} />
          </div>
        </div>
      </div>
    </>
  )
}

export default UploadCard