import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Generator from "./client"
import { compose, reset } from "./core/transform"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("orders functions and omits neutral values", () => {
  expect(compose(reset).css).toBe(
    "transform: none;\ntransform-origin: 50% 50%;"
  )
  expect(compose({ ...reset, y: -10, origin: 6 }).css).toBe(
    "transform: translate(0px, -10px);\ntransform-origin: 0% 100%;"
  )
  expect(
    compose({
      rotate: -20,
      x: 10,
      y: 30,
      skewX: 15,
      skewY: -40,
      scale: 0.55,
      origin: 5,
    }).css
  ).toBe(
    "transform: translate(10px, 30px) rotate(-20deg) skewX(15deg) skewY(-40deg) scale(0.55);\ntransform-origin: 100% 50%;"
  )
})

test("copies the preview declarations and resets the pivot and sliders", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Generator messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.rotate + " +1°" }))
  screen.getByText("16°")
  fireEvent.click(screen.getByRole("button", { name: m.rotate + " −1°" }))
  screen.getByText("15°")
  const image = screen
    .getByRole("img")
    .querySelector<HTMLElement>("[style*='transform:']")!
  fireEvent.change(screen.getByRole("slider", { name: m.rotate }), {
    target: { value: "-45" },
  })
  fireEvent.click(screen.getByRole("radio", { name: m.bottomRight }))
  expect(image.style.transform).toBe("translate(24px, 0px) rotate(-45deg)")
  expect(image.style.transformOrigin).toBe("100% 100%")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    "transform: translate(24px, 0px) rotate(-45deg);\ntransform-origin: 100% 100%;"
  )
  fireEvent.click(screen.getByText(m.reset))
  expect(image.style.transform).toBe("none")
  expect(image.style.transformOrigin).toBe("50% 50%")
})
