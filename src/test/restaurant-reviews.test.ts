import { describe, expect, it } from "vitest";
import { REVIEWS } from "@/data/habibi";

describe("Reviews shown on the site", () => {
  it("shows six reviews", () => {
    expect(REVIEWS).toHaveLength(6);
  });

  it("gives every review an author, a source line and the quote itself", () => {
    for (const review of REVIEWS) {
      expect(review.author.trim().length).toBeGreaterThan(0);
      expect(review.meta.trim().length).toBeGreaterThan(0);
      expect(review.text.trim().length).toBeGreaterThan(0);
    }
  });

  it("keeps every quote complete instead of cut off by the source", () => {
    for (const review of REVIEWS) {
      expect(review.text).not.toContain("…");
      expect(review.text.trim().endsWith("Mais")).toBe(false);
    }
  });

  it("lists each reviewer once", () => {
    const ids = new Set(REVIEWS.map((review) => review.id));
    const authors = new Set(REVIEWS.map((review) => review.author));
    expect(ids.size).toBe(REVIEWS.length);
    expect(authors.size).toBe(REVIEWS.length);
  });
});
