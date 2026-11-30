import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import LatexToMathmlConverter from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

it("previews an example, changes the layout, and clears an invalid result", () => {
  const { container } = render(<LatexToMathmlConverter messages={messages} />)
  const source = screen.getByLabelText<HTMLTextAreaElement>(messages.input)
  const output = screen.getByLabelText<HTMLTextAreaElement>(messages.output)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  expect(document.activeElement).toBe(source)
  expect(output.value).toContain(
    '<math xmlns="http://www.w3.org/1998/Math/MathML" display="block"'
  )
  expect(container.querySelector("math mfrac")).not.toBeNull()

  fireEvent.click(screen.getByRole("radio", { name: messages.inline }))
  expect(output.value).not.toContain('display="block"')
  fireEvent.change(source, { target: { value: "\\frac{x" } })
  expect(source.getAttribute("aria-invalid")).toBe("true")
  expect(output.value).toBe("")
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.copy })
      .disabled
  ).toBe(true)

  fireEvent.click(screen.getByRole("button", { name: messages.clear }))
  expect(source.value).toBe("")
  expect(source.getAttribute("aria-invalid")).toBe("false")
})
