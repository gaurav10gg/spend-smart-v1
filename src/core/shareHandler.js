// shareHandler.js
// Handles content shared from GPay, PhonePe etc via Android share sheet

/**
 * Parse shared payment text from GPay/PhonePe
 * @param {string} sharedText
 * @returns {{ amount, merchant, timestamp, upiId } | null}
 */
export function parseSharedPaymentText(sharedText) {
  if (!sharedText) return null;

  const text = sharedText.toLowerCase();

  // Must look like a payment receipt
  if (!isPaymentReceipt(text)) return null;

  const amount   = extractAmount(sharedText);
  const merchant = extractMerchant(sharedText);
  const upiId    = extractUPIId(sharedText);

  if (!amount) return null;

  return {
    amount,
    merchant:  merchant || 'Unknown',
    upiId:     upiId    || null,
    timestamp: Date.now(),
  };
}

function isPaymentReceipt(text) {
  const keywords = ['paid', 'payment', 'sent', 'upi', 'transaction'];
  return keywords.some(k => text.includes(k));
}

function extractAmount(text) {
  const patterns = [
    /(?:paid|sent|payment of)\s+(?:rs\.?|inr|₹)\s*(\d+(?:,\d+)*(?:\.\d{1,2})?)/i,
    /(?:rs\.?|inr|₹)\s*(\d+(?:,\d+)*(?:\.\d{1,2})?)/i,
    /(\d+(?:,\d+)*(?:\.\d{1,2})?)\s*(?:rs\.?|inr|₹)/i,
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

function extractMerchant(text) {
  const patterns = [
    /paid\s+(?:rs\.?|inr|₹)?\s*[\d,.]+ to\s+(.+?)(?:\n|upi|transaction|\.|via)/i,
    /to\s+(.+?)(?:\n|upi|transaction|\.|via)/i,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m && m[1]) {
      const merchant = m[1].trim();
      if (merchant.length > 1 && merchant.length < 60) return merchant;
    }
  }
  return null;
}

function extractUPIId(text) {
  const m = text.match(/[\w.\-]+@[\w]+/);
  return m ? m[0] : null;
}