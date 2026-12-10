/** Advertising is disabled. Keep legacy entry points safe for older callers. */
export function adsReady(_zone?: string) {
  return false;
}

/** Reject rather than resolving: disabled ads must never grant ad-view credit. */
export async function showRewardedAd(_zone?: string): Promise<void> {
  throw new Error("Ads are disabled");
}

export function preloadInApp(_zone?: string): void {
  // Never invoke an advertising provider, even if its SDK is already present.
}
