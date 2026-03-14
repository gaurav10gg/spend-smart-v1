// knownMerchants.js
// Maps known UPI VPAs to merchant name and category
// This saves Claude API calls — if merchant is here, no API needed

const KNOWN_MERCHANTS = {

  // Food & Dining
  'swiggy@ibl':           { name: 'Swiggy',         category: 'Food & Dining' },
  'zomato@axisbank':      { name: 'Zomato',          category: 'Food & Dining' },
  'dominos@hdfcbank':     { name: 'Dominos',         category: 'Food & Dining' },
  'mcdelivery@paytm':     { name: 'McDelivery',      category: 'Food & Dining' },
  'kfc@ybl':              { name: 'KFC',             category: 'Food & Dining' },
  'pizzahut@axisbank':    { name: 'Pizza Hut',       category: 'Food & Dining' },
  'barbeque@icici':       { name: 'Barbeque Nation', category: 'Food & Dining' },

  // Transport
  'rapido@axis':          { name: 'Rapido',          category: 'Transport' },
  'olacabs@icici':        { name: 'Ola',             category: 'Transport' },
  'uber@razorpay':        { name: 'Uber',            category: 'Transport' },
  'irctc@sbi':            { name: 'IRCTC',           category: 'Transport' },
  'redbus@paytm':         { name: 'RedBus',          category: 'Transport' },
  'rapido@ybl':           { name: 'Rapido',          category: 'Transport' },

  // Shopping
  'amazon@apl':           { name: 'Amazon',          category: 'Shopping' },
  'flipkart@axisbank':    { name: 'Flipkart',        category: 'Shopping' },
  'myntra@paytm':         { name: 'Myntra',          category: 'Shopping' },
  'meesho@paytm':         { name: 'Meesho',          category: 'Shopping' },
  'nykaa@icici':          { name: 'Nykaa',           category: 'Shopping' },
  'ajio@razorpay':        { name: 'Ajio',            category: 'Shopping' },

  // Groceries
  'bigbasket@icici':      { name: 'BigBasket',       category: 'Groceries' },
  'blinkit@icici':        { name: 'Blinkit',         category: 'Groceries' },
  'swiggyinstamart@ibl':  { name: 'Instamart',       category: 'Groceries' },
  'zepto@kotak':          { name: 'Zepto',           category: 'Groceries' },
  'jiomart@jio':          { name: 'JioMart',         category: 'Groceries' },
  'dunzo@axisbank':       { name: 'Dunzo',           category: 'Groceries' },

  // Subscriptions
  'netflix@icici':        { name: 'Netflix',         category: 'Subscriptions' },
  'spotify@icici':        { name: 'Spotify',         category: 'Subscriptions' },
  'hotstar@paytm':        { name: 'Hotstar',         category: 'Subscriptions' },
  'primevideo@apl':       { name: 'Prime Video',     category: 'Subscriptions' },
  'youtube@icici':        { name: 'YouTube Premium', category: 'Subscriptions' },
  'sonyliv@paytm':        { name: 'SonyLIV',         category: 'Subscriptions' },
  'zee5@hdfcbank':        { name: 'ZEE5',            category: 'Subscriptions' },

  // Utilities & Bills
  'airtel@axis':          { name: 'Airtel',          category: 'Utilities & Bills' },
  'jio@icici':            { name: 'Jio',             category: 'Utilities & Bills' },
  'vodafone@icici':       { name: 'Vi',              category: 'Utilities & Bills' },
  'bescom@sbi':           { name: 'BESCOM',          category: 'Utilities & Bills' },
  'tatapower@icici':      { name: 'Tata Power',      category: 'Utilities & Bills' },
  'mahadiscom@sbi':       { name: 'Mahadiscom',      category: 'Utilities & Bills' },

  // Travel
  'makemytrip@icici':     { name: 'MakeMyTrip',      category: 'Travel' },
  'goibibo@icici':        { name: 'Goibibo',         category: 'Travel' },
  'yatra@sbi':            { name: 'Yatra',           category: 'Travel' },
  'cleartrip@icici':      { name: 'Cleartrip',       category: 'Travel' },
  'airasia@paytm':        { name: 'AirAsia',         category: 'Travel' },

  // Medical
  'pharmeasy@icici':      { name: 'PharmEasy',       category: 'Medical' },
  'netmeds@hdfcbank':     { name: 'Netmeds',         category: 'Medical' },
  'apollo@hdfcbank':      { name: 'Apollo Pharmacy', category: 'Medical' },
  'tatahealth@apl':       { name: 'Tata 1mg',        category: 'Medical' },

  // Education
  'byjus@icici':          { name: 'BYJU\'S',         category: 'Education' },
  'unacademy@icici':      { name: 'Unacademy',       category: 'Education' },
  'coursera@razorpay':    { name: 'Coursera',        category: 'Education' },
  'udemy@razorpay':       { name: 'Udemy',           category: 'Education' },

};

/**
 * Look up a merchant by their VPA
 * @param {string} vpa - e.g. "swiggy@ibl"
 * @returns {{ name: string, category: string } | null}
 */
export function lookupMerchant(vpa) {
  if (!vpa) return null;
  const key = vpa.toLowerCase().trim();
  return KNOWN_MERCHANTS[key] || null;
}

/**
 * Check if a VPA is a known merchant
 * @param {string} vpa
 * @returns {boolean}
 */
export function isKnownMerchant(vpa) {
  return lookupMerchant(vpa) !== null;
}

export default KNOWN_MERCHANTS;