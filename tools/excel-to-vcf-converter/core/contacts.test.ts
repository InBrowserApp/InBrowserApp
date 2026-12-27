import { expect, it } from "vitest"
import { suggest, convert } from "./contacts"
import m from "../messages/en.json"
it("recognizes localized headings, prefers the full name and falls back to company, phone or email", () => {
  const mapping = suggest(
    {
      name: "people",
      missing: false,
      columns: ["A", "B", "C", "D", "E", "F", "G"],
      rows: [
        {
          A: "Client",
          B: "First_Name",
          C: "Last name",
          D: "Organization",
          E: "Telephone",
          F: "E-mail",
        },
      ],
    },
    { ...m, fullName: "Client" }
  )
  const { contacts, skipped } = convert(
    [
      { A: "Al", B: "Alex", C: "Reed" },
      { B: "Alex", C: "Reed" },
      { D: "Acme", E: "123" },
      { E: "456" },
      { F: "n@example.org" },
      { G: "skip" },
    ],
    mapping,
    false
  )
  expect(contacts.map((c) => c.fullName)).toEqual([
    "Al",
    "Alex Reed",
    "Acme",
    "456",
    "n@example.org",
  ])
  expect(skipped).toBe(1)
})
