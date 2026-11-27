import { describe, expect, it } from "vitest";
import { RESTAURANT } from "@/data/habibi";

describe("Restaurant contact destinations", () => {
  it("opens a conversation with the restaurant's provided number", () => {
    const url = new URL(RESTAURANT.whatsappUrl);
    expect(url.hostname).toBe("wa.me");
    expect(url.pathname).toBe("/5511984977542");
    expect(url.searchParams.get("text")).toContain("Habibi Beirut");
  });

  it("opens Google Maps for the restaurant's provided address", () => {
    const url = new URL(RESTAURANT.mapsUrl);
    expect(url.hostname).toBe("www.google.com");
    expect(url.searchParams.get("query")).toBe("Habibi Beirut R. Cubatão 687 Vila Mariana São Paulo");
  });

  it("requests directions to that same restaurant", () => {
    const url = new URL(RESTAURANT.directionsUrl);
    expect(url.pathname).toBe("/maps/dir/");
    expect(url.searchParams.get("destination")).toBe("Habibi Beirut R. Cubatão 687 Vila Mariana São Paulo");
  });

  it("opens the restaurant's own Keeta shop for delivery", () => {
    const url = new URL(RESTAURANT.deliveryUrl);
    expect(url.hostname).toBe("fooddelivery-eu.mykeeta.com");
    expect(url.pathname).toBe("/mpweb/shop_golden");
    expect(url.searchParams.get("shopId")).toBe("159408481");
    expect(url.searchParams.get("cityId")).toBe("102302389");
    expect(url.searchParams.get("locale")).toBe("pt-BR");
  });

  it("opens the restaurant's own Instagram profile", () => {
    const url = new URL(RESTAURANT.instagramUrl ?? "");
    expect(url.hostname).toBe("www.instagram.com");
    expect(url.pathname).toBe("/habibibeirut.sp/reels/");
  });
});