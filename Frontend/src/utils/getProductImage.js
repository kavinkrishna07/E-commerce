// Returns the correct image URL for a product from MongoDB path
export function getProductImage(imagePath) {
  if (!imagePath || imagePath.trim() === '') {
    return '/images/placeholder.svg';
  }

  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }

  if (imagePath.startsWith('/')) {
    return imagePath;
  }

  return `/images/${imagePath}`;
}
