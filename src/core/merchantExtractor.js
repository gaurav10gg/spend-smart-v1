// merchantExtractor.js
// Extracts a clean merchant display name from a VPA or raw merchant name

/**
 * Extract clean merchant name from VPA
 * e.g. "swiggy@ibl" -> "Swiggy"
 * e.g. "haldirams.newdelhi@hdfcbank" -> "Haldirams Newdelhi"
 * @param {string} vpa
 * @returns {string}
 */
export function extractNameFromVPA(vpa) {
  if (!vpa) return 'Unknown Merchant';

  try {
    // Take the part before @
    const handle = vpa.split('@')[0];

    // Replace dots and hyphens with spaces
    const spaced = handle.replace(/[.\-_]/g, ' ');

    // Capitalize each word
    const capitalized = spaced
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');

    return capitalized.trim() || 'Unknown Merchant';

  } catch (error) {
    console.error('merchantExtractor error:', error);
    return 'Unknown Merchant';
  }
}

/**
 * Clean up a raw merchant name from UPI pn field
 * e.g. "SWIGGY INDIA PVT LTD" -> "Swiggy India"
 * @param {string} rawName
 * @returns {string}
 */
export function cleanMerchantName(rawName) {
  if (!rawName) return null;

  // Remove common business suffixes
  const suffixes = ['PVT LTD', 'PRIVATE LIMITED', 'LTD', 'LIMITED', 'INC', 'LLC'];
  let cleaned = rawName.toUpperCase();

  suffixes.forEach(suffix => {
    cleaned = cleaned.replace(suffix, '').trim();
  });

  // Title case
  return cleaned
    .toLowerCase()
    .split(' ')
    .filter(word => word.length > 0)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
    .trim();
}

/**
 * Get the best display name from parsed UPI data
 * Prefers cleaned pn field, falls back to VPA extraction
 * @param {{ vpa, merchantName }} parsed
 * @returns {string}
 */
export function getBestMerchantName(parsed) {
  if (!parsed) return 'Unknown Merchant';

  // Try cleaning the pn (payee name) field first
  if (parsed.merchantName) {
    const cleaned = cleanMerchantName(parsed.merchantName);
    if (cleaned && cleaned.length > 0) return cleaned;
  }

  // Fall back to extracting from VPA
  return extractNameFromVPA(parsed.vpa);
}