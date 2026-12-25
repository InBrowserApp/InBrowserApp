import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { check } from "./core/check"
import m from "./messages/en.json"

afterEach(cleanup)
test("sorts numerically for the best match without reordering input or breaking ties on build metadata", () => {
  expect(
    check("^1.2.3", "1.10.0+ci.7\r\n 1.9.9 \n  \n1.10.0+ci.8\r2.0.0")
  ).toEqual({
    expanded: ">=1.2.3 <2.0.0-0",
    highest: "1.10.0+ci.7",
    rows: [
      { text: "1.10.0+ci.7", status: "match" },
      { text: "1.9.9", status: "match" },
      { text: "1.10.0+ci.8", status: "match" },
      { text: "2.0.0", status: "outside" },
    ],
  })
})
test("handles pre-1.0 carets, tildes, inclusive endpoints and alternatives", () => {
  expect(check("^0.2.3", "0.2.9\n0.3.0").highest).toBe("0.2.9")
  expect(check("~1.2.3", "1.2.4\n1.3.0").highest).toBe("1.2.4")
  expect(
    check("1.x || 3.0.0 - 3.4.0", "1.0.0\n2.0.0\n3.4.0\n3.4.1")
  ).toMatchObject({
    highest: "3.4.0",
    expanded: ">=1.0.0 <2.0.0-0 || >=3.0.0 <=3.4.0",
  })
})
test("excludes prereleases unless the same core version is opted in", () => {
  const versions = "1.2.3-beta.2\n1.3.0-beta.1"
  expect(check("*", versions)).toMatchObject({
    expanded: "*",
    highest: undefined,
  })
  expect(check(">=1.2.3-beta.1 <2", versions).highest).toBe("1.2.3-beta.2")
})
test("distinguishes syntax errors from no matches, and avoids partial results over the limits", () => {
  expect(check(" ", "1.0.0")).toEqual({})
  expect(check("latest", "")).toEqual({ error: "badRange" })
  expect(check("*".repeat(513), "")).toEqual({ error: "longRange" })
  expect(
    check("2.x", "1.2\n01.2.3\n1.0.0\n" + "a".repeat(257)).rows?.map(
      (r) => r.status
    )
  ).toEqual(["invalid", "invalid", "outside", "invalid"])
  expect(check("*", "1.2.3\n".repeat(1001))).toEqual({
    expanded: "*",
    error: "tooMany",
  })
})
test("clears stale results and allows editing and restoring the example", () => {
  render(<Client messages={m} />)
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  edit(m.range, "3.x")
  expect(screen.getByText(m.none)).toBeTruthy()
  edit(m.range, "latest")
  expect(screen.getByText(m.badRange)).toBeTruthy()
  expect(screen.queryByText(m.none)).toBeNull()
  edit(m.range, "*")
  edit(m.versions, "1.0.0\n".repeat(1001))
  expect(screen.getByText(m.tooMany)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.range))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByLabelText(m.highest).textContent).toBe("1.10.0")
})
