export const DATE_IDS = Array.from({ length: 25 }, (_, i) => `2026-12-${String(i + 1).padStart(2, '0')}`);
export const isValidId = (id?: string): id is string => !!id && DATE_IDS.includes(id);
// Resolve a media path relative to the deployed base (works on GitHub Pages).
export const asset = (p: string) => (/^(https?:|data:|blob:)/.test(p) ? p : import.meta.env.BASE_URL + p.replace(/^\//, ''));
