// ocrParser.js
// Runs OCR on a GPay screenshot and extracts payment data
import TextRecognition from '@react-native-ml-kit/text-recognition';

/**
 * Extract payment data from a GPay screenshot image
 * @param {string} imageUri - local file URI of the image
 * @returns {Promise<{ amount, merchant, timestamp } | null>}
 */
export async function extractFromScreenshot(imageUri) {
  try {
    const result = await TextRecognition.recognize(imageUri);
    const fullText = result.text;

    if (!fullText) return null;

    return parseOCRText(fullText);
  } catch (error) {
    console.error('OCR error:', error);
    return null;
  }
}

/**
 * Parse OCR text from GPay screenshot
 * @param {string} text
 * @returns {{ amount, merchant, timestamp } | null}
 */
export function parseOCRText(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);

  const amount   = extractAmount(text);
  const merchant = extractMerchant(lines);

  if (!amount) return null;

  return {
    amount,
    merchant: merchant || 'Unknown',
    timestamp: Date.now(),
  };
}

function extractAmount(text) {
  const patterns = [
    /(?:₹|rs\.?|inr)\s*(\d+(?:,\d+)*(?:\.\d{1,2})?)/i,
    /(\d+(?:,\d+)*(?:\.\d{1,2})?)\s*(?:₹|rs\.?|inr)/i,
  ];

  for (const p of patterns) {
    const m = text.match(p);
    if (m) {
      const amount = parseFloat(m[1].replace(/,/g, ''));
      if (amount > 0 && amount < 1000000) return amount;
    }
  }
  return null;
}

function extractMerchant(lines) {
  // GPay format: merchant name is usually on the line after "Paid to" or "You paid"
  for (let i = 0; i < lines.length; i++) {
    const lower = lines[i].toLowerCase();
    if (lower.includes('paid to') || lower.includes('you paid') || lower.includes('sent to')) {
      // Next line is usually the merchant name
      if (lines[i + 1] && lines[i + 1].length > 1) {
        return lines[i + 1].trim();
      }
    }
  }

  // Fallback — look for UPI ID pattern
  const upiMatch = lines.find(l => l.includes('@'));
  if (upiMatch) {
    return upiMatch.split('@')[0].trim();
  }

  return null;
}