// upiParser.js
// Takes a raw UPI string and returns a structured object
// This is the most important file in the whole project

/**
 * Parse a raw UPI payment string
 * @param {string} upiString - e.g. "upi://pay?pa=swiggy@ibl&pn=Swiggy&am=340.00&cu=INR"
 * @returns {{ vpa, merchantName, amount, currency, note, raw } | null}
 */
export function parseUPIString(upiString) {
  try {
    if (!upiString || typeof upiString !== 'string') return null;

    // Remove upi://pay? prefix and parse as query params
    const queryString = upiString.replace(/^upi:\/\/pay\?/, '');
    const params = {};

    queryString.split('&').forEach(pair => {
      const [key, value] = pair.split('=');
      if (key && value) {
        params[key.trim()] = decodeURIComponent(value.trim());
      }
    });

    // pa is mandatory — if missing, invalid UPI string
    if (!params.pa) return null;

    return {
      vpa:          params.pa   || null,    // swiggy@ibl
      merchantName: params.pn   || null,    // Swiggy India
      amount:       params.am   ? parseFloat(params.am) : null,  // 340.00
      currency:     params.cu   || 'INR',   // INR
      note:         params.tn   || null,    // Food Order
      raw:          upiString,              // original string for debugging
    };

  } catch (error) {
    console.error('upiParser error:', error);
    return null;
  }
}

/**
 * Validate that a parsed UPI object has required fields
 * @param {object} parsed
 * @returns {boolean}
 */
export function isValidParsedUPI(parsed) {
  if (!parsed) return false;
  if (!parsed.vpa) return false;
  if (parsed.amount !== null && isNaN(parsed.amount)) return false;
  return true;
}