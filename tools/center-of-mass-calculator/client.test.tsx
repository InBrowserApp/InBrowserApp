import { afterEach, expect, test } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, format } from "./core/mass"
import m from "./messages/en.json"

afterEach(cleanup)
function result(input: string, lang = "en") {
  const data = calculate(input, lang)
  if (data.kind !== "valid") throw Error(data.kind)
  return [data.total, ...data.center].map((n, i) =>
    format(n, lang, data.rows, i)
  )
}
test("computes 1D, 2D and 3D centers from signed positions", () => {
  expect(result("2 -3\n1 6")).toEqual(["3", "0"])
  expect(result("2 0 0\n1 6 0\n3 0 4")).toEqual(["6", "1", "2"])
  expect(result("1\t-2\t1\t8\r\n3\t2\t3\t-4")).toEqual(["4", "1", "2.5", "-1"])
})
test("keeps nearby offsets and opposite moments through cancellation", () => {
  expect(result("1 1e60\n1 3\n1 -1e60")).toEqual(["3", "1"])
  expect(result("1 1e-60")).toEqual(["1", "1e-60"])
  expect(result("1 9007199254740993")).toEqual(["1", "9007199254740993"])
})
test("reads localized decimals, minus signs and digits", () => {
  expect(result("1,5 −1\n1,5 2", "de")).toEqual(["3", "0,5"])
  expect(result("２　๓\n２　７")).toEqual(["4", "5"])
})
test("reports the original line, including missing tab cells", () => {
  for (const row of [
    "1",
    "1 2",
    "1 2 3 4 5",
    "1\t\t3",
    "1\t2\t",
    "2 3 a",
    "1 3 " + "0".repeat(65),
  ])
    expect(calculate("1 2 3\n\n" + row, "en")).toEqual({
      kind: "invalid",
      line: 3,
    })
  for (const mass of ["0", "-3"])
    expect(calculate(mass + " 0", "en")).toEqual({ kind: "positive", line: 1 })
  expect(calculate("1 1\n".repeat(1001), "en").kind).toBe("large")
  expect(calculate(" ".repeat(100001), "en").kind).toBe("large")
})
test("shows the center, plots all points, projects 3D and removes stale output", () => {
  const { container } = render(<Client lang="en" messages={m} />)
  const area = screen.getByRole("textbox")
  const fill = (value: string) => fireEvent.change(area, { target: { value } })
  fireEvent.click(screen.getByText(m.example))
  expect(container.querySelectorAll("circle")).toHaveLength(3)
  expect(screen.getByText("y = 2")).toBeTruthy()
  fill("1 -5 3 2\n1 3 4 8")
  expect(screen.getByText("z = 5")).toBeTruthy()
  expect(screen.getByText(m.projection)).toBeTruthy()
  fill("1 4\n2 4")
  expect(screen.getByText("x = 4")).toBeTruthy()
  expect(screen.queryByText(m.projection)).toBeNull()
  fill("1 -3\n3 1")
  expect(screen.getByText("x = 0")).toBeTruthy()
  fill("1 2\n3")
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalid.replace("{line}", "2")
  )
  fill("1 4\n0 1")
  expect(screen.getByRole("alert").textContent).toBe(
    m.positive.replace("{line}", "2")
  )
  expect(container.querySelector("circle")).toBeNull()
  fill("1 1\n".repeat(1001))
  expect(screen.getByText(m.large)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect((area as HTMLTextAreaElement).value).toBe("")
})

test("preserves close positions at large offsets and allows mixed delimiters", () => {
  expect(result("1 100000000000000.1\t2\n1\t100000000000000.3 4")).toEqual([
    "2",
    "100000000000000.2",
    "3",
  ])
  expect(result("1 9007199254740992\n1 9007199254740993")).toEqual([
    "2",
    "9007199254740992.5",
  ])
  expect(result("1 0.1234567890123456789012345")).toEqual([
    "1",
    "0.1234567890123456789012345",
  ])
})
