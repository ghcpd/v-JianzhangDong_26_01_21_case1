export const formatDate = (iso: string | undefined): string => {
  if (!iso) return '—';
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(
    new Date(iso)
  );
};

export const daysUntil = (iso: string | undefined): number | null => {
  if (!iso) return null;
  const now = new Date();
  const target = new Date(iso);
  const diff = target.getTime() - now.getTime();
  return Math.round(diff / (1000 * 60 * 60 * 24));
};

export const warrantyExpiresOn = (purchaseDate: string, months: number): string => {
  const date = new Date(purchaseDate);
  date.setMonth(date.getMonth() + months);
  return date.toISOString().slice(0, 10);
};

export const currency = (value: number): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(
    value
  );
