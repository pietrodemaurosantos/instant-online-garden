import { describe, expect, it } from "vitest";
import { MENU_PHOTOS } from "@/data/menu-photos";
import shawarmas from "@/assets/hero-shawarma.jpg";
import bowls from "@/assets/bowl-shawarma.jpg";
import bebidas from "@/assets/limonadas.jpg";
import doces from "@/assets/doces.jpg";

describe("Menu category photo selection", () => {
  it("selects shawarma photography for Shawarmas", () => {
    expect(MENU_PHOTOS.shawarmas.src).toBe(shawarmas);
  });
  it("selects bowl photography for Bowls, Caixas e Saladas", () => {
    expect(MENU_PHOTOS.bowls.src).toBe(bowls);
  });
  it("selects lemonade photography for Limonadas & Drinks", () => {
    expect(MENU_PHOTOS.bebidas.src).toBe(bebidas);
  });
  it("selects dessert photography for Doces", () => {
    expect(MENU_PHOTOS.doces.src).toBe(doces);
  });
});