const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

export async function processImageFile(file, { maxWidth = 1280, maxHeight = 1280, quality = 0.86 } = {}) {
  if (!file) throw new Error('No file selected.');
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error('Unsupported format. Please upload JPG, PNG, WebP, or GIF.');
  }
  if (file.size > 15 * 1024 * 1024) {
    throw new Error('Image file must be under 15MB.');
  }

  const rawDataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read selected image.'));
    reader.readAsDataURL(file);
  });

  if (file.type === 'image/gif') {
    if (file.size > 4 * 1024 * 1024) {
      throw new Error('Animated GIF must be under 4MB.');
    }
    return { dataUrl: rawDataUrl, width: 0, height: 0, sizeKB: Math.round(file.size / 1024) };
  }

  const img = await new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Invalid or corrupted image file.'));
    image.src = rawDataUrl;
  });

  let { width, height } = img;
  const ratio = Math.min(maxWidth / width, maxHeight / height, 1);
  const targetW = Math.max(1, Math.round(width * ratio));
  const targetH = Math.max(1, Math.round(height * ratio));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, targetW, targetH);

  const outputMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
  const compressed =
    outputMime === 'image/png'
      ? canvas.toDataURL('image/png')
      : canvas.toDataURL('image/jpeg', quality);

  return {
    dataUrl: compressed,
    width: targetW,
    height: targetH,
    sizeKB: Math.round((compressed.length * 0.75) / 1024)
  };
}
