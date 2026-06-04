const STORAGE_KEY = "schoolchoun_ads";

export function getStoredAds(): any[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function storeAd(ad: any): void {
  const ads = getStoredAds();
  const idx = ads.findIndex((a) => a.id === ad.id);
  if (idx >= 0) ads[idx] = ad;
  else ads.push(ad);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ads));
}

export function removeStoredAd(id: string): void {
  const ads = getStoredAds().filter((a) => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ads));
}
