import { describe, it, expect } from 'vitest';
import { extractDomain, formatUrl, getFaviconUrl, isValidUrl } from '../utils/urlHelper';

describe('urlHelper utilities', () => {
  it('extracts domain and strips www prefix', () => {
    expect(extractDomain('https://www.github.com/vipin-dev3/HubSpace')).toBe('github.com');
    expect(extractDomain('http://docs.python.org/3/')).toBe('docs.python.org');
    expect(extractDomain('example.com/path')).toBe('example.com');
  });

  it('falls back gracefully on malformed URLs', () => {
    expect(extractDomain('not a valid url')).toBe('not');
  });

  it('formats URLs by adding https scheme when omitted', () => {
    expect(formatUrl('huggingface.co')).toBe('https://huggingface.co');
    expect(formatUrl('  http://localhost:5173  ')).toBe('http://localhost:5173');
    expect(formatUrl('')).toBe('');
  });

  it('builds Google favicon URL for valid domains', () => {
    expect(getFaviconUrl('https://github.com', 64)).toBe(
      'https://www.google.com/s2/favicons?domain=github.com&sz=64'
    );
    expect(getFaviconUrl('')).toBe('');
  });

  it('validates URLs accurately', () => {
    expect(isValidUrl('https://arena.ai/')).toBe(true);
    expect(isValidUrl('reactbits.dev')).toBe(true);
    expect(isValidUrl('')).toBe(false);
    expect(isValidUrl('localhost')).toBe(false);
    expect(isValidUrl('not a url')).toBe(false);
  });
});
