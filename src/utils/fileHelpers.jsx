const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg']

export const validateImageFile = (file) => {
  if (!file) return false
  
  if (!ALLOWED_TYPES.includes(file.type)) {
    console.warn(`File ${file.name} is not a supported image type`)
    return false
  }

  if (file.size > MAX_FILE_SIZE) {
    console.warn(`File ${file.name} exceeds maximum size of 10MB`)
    return false
  }

  return true
}

export const createImagePreview = (file) => {
  return URL.createObjectURL(file)
}

export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}