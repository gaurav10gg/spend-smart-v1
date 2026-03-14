// categories.js
// All 12 spending categories with display names, icons, and colors

const CATEGORIES = [
  { id: 'food',          name: 'Food & Dining',      icon: '🍔', color: '#FF6B6B' },
  { id: 'transport',     name: 'Transport',           icon: '🚗', color: '#4ECDC4' },
  { id: 'shopping',      name: 'Shopping',            icon: '🛍️', color: '#45B7D1' },
  { id: 'groceries',     name: 'Groceries',           icon: '🛒', color: '#96CEB4' },
  { id: 'entertainment', name: 'Entertainment',       icon: '🎬', color: '#FFEAA7' },
  { id: 'subscriptions', name: 'Subscriptions',       icon: '📱', color: '#DDA0DD' },
  { id: 'medical',       name: 'Medical',             icon: '💊', color: '#98D8C8' },
  { id: 'education',     name: 'Education',           icon: '📚', color: '#F7DC6F' },
  { id: 'utilities',     name: 'Utilities & Bills',   icon: '⚡', color: '#BB8FCE' },
  { id: 'travel',        name: 'Travel',              icon: '✈️', color: '#85C1E9' },
  { id: 'emi',           name: 'EMI & Finance',       icon: '🏦', color: '#F0B27A' },
  { id: 'others',        name: 'Others',              icon: '📦', color: '#BDC3C7' },
];

export function getCategoryById(id) {
  return CATEGORIES.find(c => c.id === id) || CATEGORIES[11];
}

export function getCategoryByName(name) {
  return CATEGORIES.find(c => c.name === name) || CATEGORIES[11];
}

export default CATEGORIES;