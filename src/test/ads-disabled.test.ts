import { afterEach, describe, expect, it, vi } from "vitest";
import { adsReady, preloadInApp, showRewardedAd } from "@/lib/ads";

describe("advertising disabled", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("never invokes a previously loaded provider for automatic ads", () => {
    const provider = vi.fn();
    vi.stubGlobal("show_12319491", provider);
    preloadInApp("12319491");
    expect(provider).not.toHaveBeenCalled();
  });

  it("does not report rewarded ads as ready even if a provider exists", () => {
    vi.stubGlobal("show_12319491", vi.fn());
    expect(adsReady("12319491")).toBe(false);
  });

  it("rejects rewarded ads without calling the provider or granting completion", async () => {
    const provider = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("show_12319491", provider);
    await expect(showRewardedAd("12319491")).rejects.toThrow("Ads are disabled");
    expect(provider).not.toHaveBeenCalled();
  });
});
