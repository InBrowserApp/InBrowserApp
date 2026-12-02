import { expect, test } from "vitest"
import {
  EMPTY_PROJECT,
  EXAMPLE_PROJECT,
  MAX_POSITION,
  addTable,
  readProject,
} from "./model"

test("round-trips projects with self-references and a new table at the coordinate limit", () => {
  const project = structuredClone(EXAMPLE_PROJECT)
  project.tables[0]!.y = MAX_POSITION
  project.relationships.push({
    id: "self-reference",
    from: "customers.email",
    to: "customers.id",
    cardinality: "oneToOne",
  })
  const next = addTable(project)
  expect(readProject(JSON.stringify(next.project))).toEqual(next.project)
  expect(readProject(JSON.stringify(EMPTY_PROJECT))).toEqual(EMPTY_PROJECT)
})

test("rejects dangling and duplicate relationships or non-unique identifiers", () => {
  const link = EXAMPLE_PROJECT.relationships[0]!
  for (const invalid of [
    { ...link, id: "dangling", to: "missing.id" },
    { ...link, id: "duplicate" },
    { ...link, id: "self", to: link.from },
    { ...link, from: "orders.id" },
  ]) {
    expect(() =>
      readProject(
        JSON.stringify({
          ...EXAMPLE_PROJECT,
          relationships: [...EXAMPLE_PROJECT.relationships, invalid],
        })
      )
    ).toThrow("Invalid input")
  }
})
