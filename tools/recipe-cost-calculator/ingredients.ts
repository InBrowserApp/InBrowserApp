import type { Ingredient, Unit } from "./core/cost"
import type english from "./messages/en.json"
export type Messages = typeof english

export function blank(id: number): Ingredient {
  return {
    id,
    name: "",
    price: "",
    size: "",
    sizeUnit: "g",
    used: "",
    usedUnit: "g",
  }
}
export function example(m: Messages, lang: string): Ingredient[] {
  const { format } = new Intl.NumberFormat(lang, {
    useGrouping: false,
    minimumFractionDigits: 2,
    numberingSystem: "latn",
  })
  return [
    {
      id: 1,
      name: m.flour,
      price: format(2.4),
      size: "1",
      sizeUnit: "kg",
      used: "250",
      usedUnit: "g",
    },
    {
      id: 2,
      name: m.milk,
      price: format(1.6),
      size: "1",
      sizeUnit: "L",
      used: "250",
      usedUnit: "mL",
    },
    {
      id: 3,
      name: m.eggs,
      price: format(3.6),
      size: "12",
      sizeUnit: "piece",
      used: "2",
      usedUnit: "piece",
    },
  ]
}

export function unitLabel(m: Messages, u: Unit) {
  return u in m ? m[u as keyof Messages] : u
}
