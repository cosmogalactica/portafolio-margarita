export type ImageFitMode = 'cover' | 'contain' | 'natural';

/**
 * Detecta el modo de ajuste óptimo para una imagen según sus dimensiones naturales:
 * - Todas las imágenes horizontales (naturalWidth > naturalHeight) usan 'cover' para abarcar todo el marco.
 * - Imágenes verticales o cuadradas (naturalWidth <= naturalHeight) usan 'natural' o 'contain' para no recortarse.
 */
export function detectImageFitMode(img: HTMLImageElement): ImageFitMode {
  const { naturalWidth, naturalHeight } = img;
  if (!naturalWidth || !naturalHeight) return 'contain';

  if (naturalWidth > naturalHeight) {
    return 'cover';
  }

  const container = img.parentElement;
  const containerWidth = container?.clientWidth || 0;
  const containerHeight = container?.clientHeight || 0;

  if (
    containerWidth > 0 &&
    containerHeight > 0 &&
    naturalWidth < containerWidth &&
    naturalHeight < containerHeight
  ) {
    return 'natural';
  }

  return 'contain';
}

export function getImageFitClass(fitMode: ImageFitMode | undefined, forceContain = false): string {
  if (forceContain) {
    return 'w-full h-full object-contain';
  }
  if (fitMode === 'natural') {
    return 'max-w-full max-h-full w-auto h-auto object-contain';
  }
  if (fitMode === 'cover') {
    return 'w-full h-full object-cover';
  }
  return 'max-w-full max-h-full object-contain';
}
