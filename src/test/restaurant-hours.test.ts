import { describe, expect, it } from "vitest";
import { RESTAURANT } from "@/data/habibi";

describe("Confirmed restaurant opening hours", () => {
  it.each([
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado",
    "Domingo",
  ])("opens from 11:30 to 22:00 on %s", (day) => {
    expect(RESTAURANT.weeklyHours.find((hours) => hours.day === day)).toEqual({
      day,
      opens: "11:30",
      closes: "22:00",
    });
  });
});