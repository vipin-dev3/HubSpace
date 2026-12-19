import { describe, it, expect } from 'vitest';
import { INITIAL_CATEGORIES, INITIAL_LINKS } from '../data/linksData';
import { isValidUrl } from '../utils/urlHelper';

const BANNED_DOMAINS = [
  'logoai.com',
  'ssltrust.in',
  'studio.orbismedia.ca',
  'lookups.io',
  'plusai.com',
  'chatgpt.com',
  'claude.ai',
];

describe('linksData catalog integrity', () => {
  it('contains expected categories with unique IDs and metadata', () => {
    expect(INITIAL_CATEGORIES.length).toBe(13);
    const categoryIds = new Set(INITIAL_CATEGORIES.map((c) => c.id));
    expect(categoryIds.size).toBe(INITIAL_CATEGORIES.length);

    for (const cat of INITIAL_CATEGORIES) {
      expect(cat.id).toBeTruthy();
      expect(cat.name).toBeTruthy();
      expect(cat.description).toBeTruthy();
      expect(cat.icon).toBeTruthy();
    }
  });

  it('contains unique link IDs and valid category references', () => {
    expect(INITIAL_LINKS.length).toBe(171);
    const linkIds = new Set(INITIAL_LINKS.map((l) => l.id));
    expect(linkIds.size).toBe(INITIAL_LINKS.length);

    const validCategories = new Set(INITIAL_CATEGORIES.map((c) => c.id));
    for (const link of INITIAL_LINKS) {
      expect(validCategories.has(link.categoryId)).toBe(true);
      expect(link.title.trim().length).toBeGreaterThan(0);
      expect(link.description.trim().length).toBeGreaterThan(0);
      expect(Array.isArray(link.tags)).toBe(true);
      expect(link.tags.length).toBeGreaterThan(0);
      expect(isValidUrl(link.url)).toBe(true);
      expect(link.url.startsWith('https://')).toBe(true);
    }
  });

  it('excludes all previously purged or paid-only domains', () => {
    for (const link of INITIAL_LINKS) {
      const lower = link.url.toLowerCase();
      for (const banned of BANNED_DOMAINS) {
        expect(lower.includes(banned)).toBe(false);
      }
    }
  });
});
