import { describe, expect, it } from "vitest";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/habibi";

describe("Prices transcribed from the November 2025 menu photos", () => {
  it.each(["bowl-frango", "bowl-falafel", "bowl-carne", "bowl-misto"])(
    "keeps only the photographed R$12 combo as a bowl addition for %s",
    (id) => {
      expect(MENU_ITEMS.find((item) => item.id === id)?.additions).toEqual([
        {
          name: "Adicione um Combo",
          description: "Salada de repolho + limonada artesanal",
          amount: 12,
        },
      ]);
    },
  );
  it.each([
    ["tradicional-frango", 28, 33], ["tradicional-falafel", 28, 33],
    ["tradicional-carne", 33, 38], ["tradicional-misto", 30, 35],
    ["habibi-frango", 28, 33], ["habibi-falafel", 28, 33],
    ["habibi-carne", 33, 38], ["habibi-misto", 30, 35],
    ["trufada", 35, 40], ["frango-tropical", 35, 40], ["pistache", 35, 40],
  ])("keeps both shawarma size prices for %s", (id, regular, lendario) => {
    expect(MENU_ITEMS.find((item) => item.id === id)?.prices).toEqual([
      { label: "Regular", amount: regular }, { label: "Lendário", amount: lendario },
    ]);
  });
  it.each([
    ["bowl-frango", 38, 45], ["bowl-falafel", 38, 45],
    ["bowl-carne", 42, 49], ["bowl-misto", 40, 47],
  ])("names the larger bowl size after the extra protein for %s", (id, regular, lendario) => {
    expect(MENU_ITEMS.find((item) => item.id === id)?.prices).toEqual([
      { label: "Regular", amount: regular },
      { label: "Lendário (mais proteína)", amount: lendario },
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
  it.each(["caipirinha-zaatar", "heineken", "shawarma-doce"])(
    "keeps %s without a price so the site still asks the visitor to consult",
    (id) => {
      expect(MENU_ITEMS.find((item) => item.id === id)?.prices).toBeUndefined();
    },
  );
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

describe("Menu naming shown to visitors", () => {
  it.each([
    ["tradicional-misto", "Shawarma Tradicional Misto"],
    ["habibi-misto", "Habibi Beirut Shawarma Misto"],
    ["bowl-misto", "Bowl Misto"],
  ])("shows %s with the corrected name", (id, name) => {
    expect(MENU_ITEMS.find((item) => item.id === id)?.name).toBe(name);
  });
  it("names the bowls tab after everything it holds", () => {
    expect(MENU_CATEGORIES.find((category) => category.id === "bowls")?.label).toBe(
      "Bowls, Caixas e Saladas",
    );
  });
});
