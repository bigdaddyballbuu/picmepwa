import imageCompression from 'browser-image-compression';

export async function compressImage(file: File): Promise<File> {
  // If file is already smaller than 300KB, skip heavy compression
  if (file.size <= 300 * 1024) {
    return file;
  }

  const options = {
    maxSizeMB: 0.8,              // Max 800 KB
    maxWidthOrHeight: 1920,       // Full HD max
    useWebWorker: true,
    fileType: 'image/webp',       // Convert to WebP for fast mobile loading
  };

  try {
    const compressedFile = await imageCompression(file, options);
    return compressedFile;
  } catch (error) {
    console.warn('Image compression fallback to original file:', error);
    return file;
  }
}
