export const formatCurrency = (amount, currency) => {
  const n = Number(amount) || 0;
  if (currency === 'INR') return `₹${n.toLocaleString('en-IN')}`;
  return `$${n.toLocaleString('en-US')}`;
};

export const formatDate = (date) => {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const formatDateTime = (date) => {
  if (!date) return '—';
  return new Date(date).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const countryFlag = (country) => {
  if (country === 'India') return '🇮🇳';
  if (country === 'USA') return '🇺🇸';
  return '🌍';
};
