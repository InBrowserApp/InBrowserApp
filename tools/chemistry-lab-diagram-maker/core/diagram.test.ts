import { expect, test } from "vitest"

import {
  addEquipment,
  place,
  replaceItem,
  rotate,
  size,
  templates,
  type Diagram,
} from "./diagram"
import { initHistory, updateHistory } from "./history"

const empty: Diagram = []

test("prefers free positions for new apparatus and uses a unique ID", () => {
  const first = addEquipment(empty, "beaker")
  expect(first).toMatchObject({
    id: 1,
    x: 360,
    y: 210,
    kind: "beaker",
    label: "",
    angle: 0,
  })
  const other = addEquipment([first], "flask")
  expect(other).toMatchObject({ id: 2, x: 160, y: 210 })
  let crowded = empty
  for (let index = 0; index < 7; index++)
    crowded = [...crowded, addEquipment(crowded, "beaker")]
  expect(addEquipment(crowded, "beaker")).toMatchObject({
    id: 8,
    x: 360,
    y: 210,
  })
})

test("keeps the apparatus visible when it is moved or rotated near a corner", () => {
  const item = place(addEquipment(empty, "testTube"), { x: -100, y: 500 })
  expect(item).toMatchObject({ x: 31, y: 327 })
  const turned = rotate(item)
  expect(size(turned)).toEqual({ width: 116, height: 38 })
  expect(turned).toMatchObject({ x: 70, y: 327, angle: 90 })
  expect(rotate({ ...turned, angle: 270 }).angle).toBe(0)
})

test("updates just the chosen piece and keeps the sample independent", () => {
  const example = templates.filtration
  const part = example[2]!
  const labeled = replaceItem(example, { ...part, label: "Filter paper" })
  expect(labeled[2]?.label).toBe("Filter paper")
  expect(example[2]?.label).toBe("")
  expect(labeled[0]).toBe(example[0])
  expect(templates.titration.map(({ kind }) => kind)).toEqual([
    "stand",
    "clamp",
    "burette",
    "flask",
  ])
})

test("restores templates and clearing and resets redo after a new edit", () => {
  const start = initHistory(templates.filtration)
  expect(updateHistory(start, { type: "undo" })).toBe(start)
  expect(updateHistory(start, { type: "redo" })).toBe(start)
  expect(updateHistory(start, { type: "edit", diagram: start.present })).toBe(
    start
  )
  const loaded = updateHistory(start, {
    type: "edit",
    diagram: templates.titration,
  })
  const cleared = updateHistory(loaded, { type: "edit", diagram: [] })
  const undone = updateHistory(cleared, { type: "undo" })
  expect(undone.present).toBe(templates.titration)
  expect(updateHistory(undone, { type: "redo" })).toEqual(cleared)
  const edited = updateHistory(undone, {
    type: "edit",
    diagram: [addEquipment(undone.present, "beaker")],
  })
  expect(edited.next).toEqual([])
})
