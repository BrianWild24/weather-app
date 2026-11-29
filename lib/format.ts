// Non-finite input (NaN, Infinity) is not specially handled; it follows toFixed defaults.
export function formatTemperature(celsius: number): string {
  const formatted = celsius.toFixed(1);
  return `${formatted === '-0.0' ? '0.0' : formatted}°C`;
}

// NaN is not specially handled: it fails every `<` check and returns 'Very high'.
export function formatUvIndex(n: number): 'Low' | 'Moderate' | 'High' | 'Very high' {
  if (n < 3) return 'Low';
  if (n < 6) return 'Moderate';
  if (n < 8) return 'High';
  return 'Very high';
}
