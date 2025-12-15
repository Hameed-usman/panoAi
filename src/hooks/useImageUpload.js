import React, { useState, useEffect, useRef } from 'react';

// ============================================================================
// CUSTOM HOOK: useImageUpload
// ============================================================================
const useImageUpload = (maxImages = 5) => {
  const [images, setImages] = useState([]);
  const activePreviews = useRef(new Set()); // tracks all active blob URLs

  const validateImageFile = (file) => {
    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
    const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

    if (!ALLOWED_TYPES.includes(file.type)) {
      console.warn(`File "${file.name}" has unsupported type: ${file.type}`);
      return false;
    }
    if (file.size > MAX_FILE_SIZE) {
      console.warn(`File "${file.name}" is too large (${(file.size / 1024 / 1024).toFixed(1)} MB)`);
      return false;
    }
    return true;
  };

  const addImages = (incomingFiles) => {
    // ← FIX 1: FileList (from <input> or drag&drop) is not an Array → convert it
    const fileArray = incomingFiles && 'length' in incomingFiles
      ? Array.from(incomingFiles)
      : Array.isArray(incomingFiles)
        ? incomingFiles
        : [];

    if (fileArray.length === 0) return;

    const validFiles = fileArray.filter(validateImageFile);
    const remainingSlots = maxImages - images.length;
    if (remainingSlots <= 0) return;

    const filesToAdd = validFiles.slice(0, remainingSlots);

    const newImages = filesToAdd.map((file) => {
      const preview = URL.createObjectURL(file);
      activePreviews.current.add(preview); // track for later cleanup

      return {
        id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        file,
        name: file.name,
        preview,
      };
    });

    setImages((prev) => [...prev, ...newImages]);
  };

  const removeImage = (id) => {
    setImages((prev) => {
      const image = prev.find((img) => img.id === id);
      if (image?.preview) {
        URL.revokeObjectURL(image.preview);
        activePreviews.current.delete(image.preview);
      }
      return prev.filter((img) => img.id !== id);
    });
  };

  const clearImages = () => {
    images.forEach((image) => {
      if (image.preview) {
        URL.revokeObjectURL(image.preview);
        activePreviews.current.delete(image.preview);
      }
    });
    setImages([]);
  };

  // ← FIX 2: Prevent memory leak when component unmounts
  useEffect(() => {
    return () => {
      activePreviews.current.forEach((url) => URL.revokeObjectURL(url));
      activePreviews.current.clear();
    };
  }, []);

  return {
    images,
    addImages,
    removeImage,
    clearImages,
    maxImages,
    hasImages: images.length > 0,
    canAddMore: images.length < maxImages,
    uploadedCount: images.length,
  };
};

export { useImageUpload };