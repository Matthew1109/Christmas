// Unlock status lives ONLY here, in its own localStorage key, keyed by date id.
// It is independent of content, passwords and app version, and per device.
const UNLOCK_KEY = 'christmas.unlocked';

export function getUnlocked(): Record<string, true> {
  try {
    return JSON.parse(localStorage.getItem(UNLOCK_KEY) || '{}');
  } catch {
    return {};
  }
}
export function isUnlocked(id: string): boolean {
  return getUnlocked()[id] === true;
}
export function setUnlocked(id: string): void {
  localStorage.setItem(UNLOCK_KEY, JSON.stringify({ ...getUnlocked(), [id]: true }));
}

// Generic per-activity saved data (wish, bucket list ticks).
export function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem('christmas.' + key);
    return v === null ? fallback : (JSON.parse(v) as T);
  } catch {
    return fallback;
  }
}
export function save(key: string, value: unknown): void {
  localStorage.setItem('christmas.' + key, JSON.stringify(value));
}
