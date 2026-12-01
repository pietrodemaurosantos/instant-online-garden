import { describe, expect, it } from "vitest";
import { MENU_ITEMS } from "@/data/habibi";

describe("Prices transcribed from the November 2025 menu photos", () => {
  it.each(["bowl-frango", "bowl-falafel", "bowl-carne", "bowl-misto"])("keeps the photographed R$12 combo for %s", (id) => {
    expect(MENU_ITEMS.find((item) => item.id === id)?.additions?.[0]).toEqual({
      name: "Adicione um Combo", description: "Salada de repolho + limonada artesanal", amount: 12,
    });
  });
  it.each(["bowl-frango", "bowl-falafel", "bowl-carne", "bowl-misto"])("leaves the obscured extra protein price unspecified for %s", (id) => {
    const addition = MENU_ITEMS.find((item) => item.id === id)?.additions?.[1];
    expect(addition).toEqual({ name: "Extra de proteína", description: "Mais proteína no seu bowl." });
    expect(addition).not.toHaveProperty("amount");
  });
  it.each([
    ["tradicional-frango", 28, 33], ["tradicional-falafel", 28, 33],
    ["tradicional-carne", 33, 38], ["tradicional-misto", 30, 35],
    ["habibi-frango", 28, 33], ["habibi-falafel", 28, 33],
    ["habibi-carne", 33, 38], ["habibi-misto", 30, 35],
    ["trufada", 35, 40], ["frango-tropical", 35, 40], ["pistache", 35, 40],
    ["bowl-frango", 38, 45], ["bowl-falafel", 38, 45],
    ["bowl-carne", 42, 49], ["bowl-misto", 40, 47],
  ])("keeps both size prices for %s", (id, regular, lendario) => {
    expect(MENU_ITEMS.find((item) => item.id === id)?.prices).toEqual([
      { label: "Regular", amount: regular }, { label: "Lendário", amount: lendario },
    ]);
  });
  it.each([
    ["mini-sanduiches", 200], ["caixa-familiar", 225], ["melancia-queijo", 25],
    ["salada-verde", 25], ["coleslaw", 12], ["limonada-tradicional", 12],
    ["limonada-rosas", 12], ["limonada-pistache", 12], ["limonada-zaatar", 12],
    ["morangos-chocolate", 20], ["brownie", 20], ["panqueca", 20], ["morango-dubai", 25],
  ])("keeps the photographed price for %s", (id, price) => {
    expect(MENU_ITEMS.find((item) => item.id === id)?.prices?.map((value) => value.amount)).toEqual([price]);
  });
  it("preserves the three bowl bases and two-sauce selection", () => {
    const bowl = MENU_ITEMS.find((item) => item.id === "bowl-frango");
    expect(bowl?.options?.[0]?.choices).toEqual(["Salada Verde", "Arroz", "Batata com coentro"]);
    expect(bowl?.options?.[1]?.choices).toHaveLength(8);
    expect(bowl?.options?.[2]?.choices).toEqual(["Picante da Casa (grátis)"]);
  });
  it.each(["brownie", "panqueca"])("preserves dessert customization for %s", (id) => {
    const item = MENU_ITEMS.find((entry) => entry.id === id);
    expect(item?.options?.map((option) => option.choices.length)).toEqual([2, 4, 4]);
  });
});