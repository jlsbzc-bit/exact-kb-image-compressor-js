/**
 * Client-side exact-KB image compressor using HTMLCanvasElement.toBlob() + binary search.
 * Live interactive tool with 300 DPI & passport/exam presets: https://resize.0ub.com/
 */

export async function compressCanvasToKB(canvas, targetKB, mimeType = 'image/jpeg') {
  const targetBytes = targetKB * 1024;
  let low = 0.06;
  let high = 0.98;
  let bestBlob = null;

  for (let i = 0; i < 8; i++) {
    const mid = (low + high) / 2;
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, mimeType, mid));
    if (!blob) break;
    if (blob.size <= targetBytes) {
      bestBlob = blob;
      low = mid;
    } else {
      high = mid;
    }
  }
  return bestBlob;
}

export async function compressImageFileToKB(
  file,
  { targetKB = 50, maxWidth = 1200, maxHeight = 1200, mimeType = 'image/jpeg' } = {}
) {
  const bitmap = await createImageBitmap(file);
  let width = bitmap.width;
  let height = bitmap.height;

  const scale = Math.min(1, maxWidth / width, maxHeight / height);
  width = Math.max(1, Math.round(width * scale));
  height = Math.max(1, Math.round(height * scale));

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  for (let attempt = 0; attempt < 6; attempt++) {
    canvas.width = width;
    canvas.height = height;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(bitmap, 0, 0, width, height);

    const blob = await compressCanvasToKB(canvas, targetKB, mimeType);
    if (blob && blob.size <= targetKB * 1024) {
      bitmap.close();
      return blob;
    }
    width = Math.max(100, Math.round(width * 0.85));
    height = Math.max(100, Math.round(height * 0.85));
  }

  bitmap.close();
  return new Promise((resolve) => canvas.toBlob(resolve, mimeType, 0.1));
}
