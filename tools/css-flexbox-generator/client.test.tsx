import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Generator from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
function setup() {
  const { container } = render(<Generator messages={m} />)
  return {
    preview: screen.getByRole("img"),
    code: container.querySelector("pre")!,
  }
}
function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label, { exact: false }), {
    target: { value },
  })
}

test("exports only applicable container styles, independent of preview count", () => {
  const { preview, code } = setup()
  expect(preview.children).toHaveLength(3)
  expect(
    screen.getByRole("combobox", { name: /Main axis\s*justify-content/ })
  ).toBeTruthy()
  expect(code.textContent).toBe(`.container {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: center;
  align-items: center;
  gap: 12px;
}`)
  const original = code.textContent
  change(m.count, "6")
  expect(preview.children).toHaveLength(6)
  expect(code.textContent).toBe(original)
  change(m.gap, "0")
  expect(preview.style.gap).toBe("0px")
  expect(code.textContent).toContain("gap: 0px;")
})
test("syncs presets, reverse order and wrapped line alignment with the CSS", () => {
  const { preview, code } = setup()
  fireEvent.click(screen.getByText(m.toolbar))
  expect(preview.children).toHaveLength(2)
  expect(preview.style.justifyContent).toBe("space-between")
  fireEvent.click(screen.getByText(m.tags))
  expect(preview.children).toHaveLength(6)
  for (const [name, value] of Object.entries({
    "flex-direction": "column-reverse",
    "flex-wrap": "wrap-reverse",
    "justify-content": "space-evenly",
    "align-items": "stretch",
    "align-content": "space-around",
  })) {
    change(name, value)
    expect(preview.style.getPropertyValue(name)).toBe(value)
    expect(code.textContent).toContain(name + ": " + value + ";")
  }
  change("flex-wrap", "nowrap")
  expect(screen.queryByRole("combobox", { name: /align-content/ })).toBeNull()
  expect(code.textContent).not.toContain("align-content")
  expect(preview.style.alignContent).toBe("")
  change("flex-wrap", "wrap")
  expect(preview.style.alignContent).toBe("space-around")
  fireEvent.click(screen.getByText(m.center))
  expect(preview.style.flexDirection).toBe("row")
})
