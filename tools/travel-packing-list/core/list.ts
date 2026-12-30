import type english from "../messages/en.json"
export type Messages = typeof english
const extras = {
  cold: ["coat", "hat"],
  rain: ["shell"],
  beach: ["swim", "towel"],
  work: ["formal", "laptop"],
  abroad: ["passport", "adapter"],
  walk: ["boots", "bottle"],
} as const
type Option = keyof typeof extras
export const options = Object.keys(extras) as Option[]
export type Trip = {
  days: string
  wash: string
  selected: string[]
  removed: string[]
  done: string[]
  personal: string[]
}
export const initial: Trip = {
  days: "7",
  wash: "",
  selected: [],
  removed: [],
  done: [],
  personal: [],
}

export function restore(raw: string | null): Trip {
  if (!raw) return initial
  const value = JSON.parse(raw)
  if (
    typeof value?.days !== "string" ||
    typeof value.wash !== "string" ||
    ![value.selected, value.removed, value.done, value.personal].every(
      (a) => Array.isArray(a) && a.every((v) => typeof v === "string")
    )
  )
    return initial
  return value
}
export function daysOf(raw: string) {
  const text = raw
    .trim()
    .replace(/[０-９]/g, (c) => c.normalize("NFKC"))
    .replace(/[٠-٩۰-۹०-९๐-๙]/g, (c) =>
      String((c.charCodeAt(0) % 16) - (c >= "०" && c <= "९" ? 6 : 0))
    )
  return /^\d+$/.test(text) && Number(text) >= 1 && Number(text) <= 365
    ? Number(text)
    : 0
}
export function toggle(items: string[], v: string) {
  return items.includes(v) ? items.filter((x) => x !== v) : [...items, v]
}
export type Entry = { id: string; label: string }
export function checklist(trip: Trip, m: Messages, lang: string) {
  const days = daysOf(trip.days)
  const wash = trip.wash.trim() ? daysOf(trip.wash) : days
  const n = Math.min(days, wash)
  if (!n) return { days, wash, groups: [] }
  const counts: Partial<Record<keyof Messages, number>> = {
    tops: n,
    underwear: n,
    socks: n,
    bottoms: Math.ceil(n / 3),
  }
  function group(title: string, keys: (keyof Messages)[]) {
    const items = keys
      .filter((k) => !trip.removed.includes(k))
      .map((id) => {
        const count = counts[id]
        return {
          id: count ? id + ":" + count : id,
          label: count ? m[id] + " × " + count.toLocaleString(lang) : m[id],
        }
      })
    return { title, items }
  }
  const groups = [
    group(m.essentials, ["id", "tickets", "wallet", "phone", "keys"]),
    group(m.clothes, [
      "tops",
      "bottoms",
      "underwear",
      "socks",
      "sleep",
      "shoes",
    ]),
    group(m.care, ["teeth", "soap", "deodorant", "medicine", "sun"]),
    group(
      m.extras,
      options.flatMap((k) => (trip.selected.includes(k) ? [...extras[k]] : []))
    ),
    {
      title: m.personal,
      items: trip.personal.map((label) => ({ id: "custom:" + label, label })),
    },
  ].filter((g) => g.items.length)
  return { days, wash, groups }
}
