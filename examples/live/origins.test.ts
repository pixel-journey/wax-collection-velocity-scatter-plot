import { describe, expect, it } from "vitest";
import { ATOMIC_ORIGINS, salesUrl } from "./origins";

describe("salesUrl", () => {
  it("builds a sold-listing page and refuses a path on the origin", () => {
    const row = salesUrl("https://wax.api.atomicassets.io/", 20, "PixelJourney");
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(row.url).toBe(
      "https://wax.api.atomicassets.io/atomicmarket/v1/sales?state=3&limit=20&order=desc&sort=updated&collection_name=pixeljourney"
    );
    expect(salesUrl("https://wax.api.atomicassets.io/atomicmarket", 20).ok).toBe(false);
    expect(salesUrl(ATOMIC_ORIGINS[0], 101).ok).toBe(false);
  });
});
