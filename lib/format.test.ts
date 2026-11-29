import { describe, it, expect } from 'vitest';
import { formatTemperature, formatUvIndex } from './format';

describe('formatTemperature', () => {
  it('rounds up to one decimal', () => {
    expect(formatTemperature(21.46)).toBe('21.5°C');
  });

  it('rounds down to one decimal', () => {
    expect(formatTemperature(21.44)).toBe('21.4°C');
  });

  it('adds a trailing decimal to integers', () => {
    expect(formatTemperature(20)).toBe('20.0°C');
  });

  it('formats zero', () => {
    expect(formatTemperature(0)).toBe('0.0°C');
  });

  it('formats negative values', () => {
    expect(formatTemperature(-5.26)).toBe('-5.3°C');
  });

  it('does not return negative zero', () => {
    expect(formatTemperature(-0.04)).toBe('0.0°C');
  });
});

describe('formatUvIndex', () => {
  it('returns Low below 3', () => {
    expect(formatUvIndex(0)).toBe('Low');
    expect(formatUvIndex(2.9)).toBe('Low');
  });

  it('returns Moderate from 3 up to below 6', () => {
    expect(formatUvIndex(3)).toBe('Moderate');
    expect(formatUvIndex(5.9)).toBe('Moderate');
  });

  it('returns High from 6 up to below 8', () => {
    expect(formatUvIndex(6)).toBe('High');
    expect(formatUvIndex(7.9)).toBe('High');
  });

  it('returns Very high from 8 upwards', () => {
    expect(formatUvIndex(8)).toBe('Very high');
    expect(formatUvIndex(11)).toBe('Very high');
  });
});
