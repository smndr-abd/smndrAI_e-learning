// price_cents is the price x 100. Free courses have 0.
export function formatPrice(cents: number, currency = "USD") {
  if (cents === 0) return "Free";
  const value = cents / 100;
  const text = Number.isInteger(value) ? value.toLocaleString("en-US") : value.toFixed(2);
  return `${text} ${currency}`;
}
