// src/utils/cdn.ts
export const getCloudName = (): string => {
  const name = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
  if (!name) {
    console.warn('VITE_CLOUDINARY_CLOUD_NAME not set — cdn URLs will be invalid.')
  }
  return name || 'PLEASE_SET_CLOUD_NAME'
}

/**
 * Build Cloudinary URL from public ID.
 * 
 * @param path - Public ID (with or without folder path, with or without extension)
 * @param opts - Transformation options (e.g., { w: 800, q: 'auto', f: 'auto' })
 * @param version - Optional version parameter (e.g., 'v1764166225'). If not provided, Cloudinary will use latest.
 * 
 * Example: 
 * - cdn('albums/baby-maternity/image_01_vndwey', { w: 1200, q: 'auto', f: 'auto' })
 * - cdn('albums/baby-maternity/image_01_vndwey.jpg', { w: 1200 })
 */
export const cdn = (
  path: string,
  opts: Record<string, string | number> = {},
  version?: string
) => {
  const cloudName = getCloudName()
  
  // Remove extension if present (Cloudinary handles format via f_auto)
  const publicId = path.replace(/\.(jpg|jpeg|png|webp|gif)$/i, '')
  
  // Build transformation string
  const parts: string[] = []
  for (const [k, v] of Object.entries(opts)) {
    parts.push(`${k}_${v}`)
  }
  const transform = parts.length ? parts.join(',') + '/' : ''
  
  // Add version if provided
  const versionPart = version ? `${version}/` : ''
  
  return `https://res.cloudinary.com/${cloudName}/image/upload/${versionPart}${transform}${publicId}`
}
