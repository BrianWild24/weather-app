// NaN and negative input are not specially handled; they follow the if-chain below.
export function formatUvIndex(n: number): string {
  if (n < 3) {
    return 'Low';
  }
  if (n < 6) {
    return 'Moderate';
  }
  if (n < 8) {
    return 'High';
  }
  return 'Very high';
}
