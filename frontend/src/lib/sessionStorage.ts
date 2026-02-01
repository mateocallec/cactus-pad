// Session storage utilities for Cactus Pad password management

export interface CactusKey {
  id: string;
  slug: string;
  password?: string;
}

const STORAGE_KEY = 'cactus_keys';

export function getCactusKeys(): CactusKey[] {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function getCactusKey(slug: string): CactusKey | undefined {
  const keys = getCactusKeys();
  return keys.find(k => k.slug === slug);
}

export function setCactusKey(key: CactusKey): void {
  const keys = getCactusKeys();
  const existingIndex = keys.findIndex(k => k.slug === key.slug);
  
  if (existingIndex >= 0) {
    keys[existingIndex] = key;
  } else {
    keys.push(key);
  }
  
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(keys));
}

export function removeCactusKey(slug: string): void {
  const keys = getCactusKeys();
  const filtered = keys.filter(k => k.slug !== slug);
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

export function updateCactusKeyPassword(slug: string, password: string | undefined): void {
  const keys = getCactusKeys();
  const key = keys.find(k => k.slug === slug);
  
  if (key) {
    if (password) {
      key.password = password;
    } else {
      delete key.password;
    }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(keys));
  }
}
