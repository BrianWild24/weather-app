// Non-finite input (NaN, Infinity) is not specially handled; it follows toFixed defaults.
export function formatTemperature(celsius: number): string {
  const formatted = celsius.toFixed(1);
  return `${formatted === '-0.0' ? '0.0' : formatted}°C`;
}

export function formatVisibility(km: number): string {
  const formatted = km.toFixed(1);
  return `${formatted === '-0.0' ? '0.0' : formatted} km`;
}
