import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import TimecodeCalculator from "./client"
import m from "./messages/en.json"

const output = () =>
  screen.getByRole("status", { name: /SMPTE timecode|Frame count/ })
const example = () => screen.getByRole("button", { name: m.example })
const frameRate = () => screen.getByLabelText(m.frameRate)
const change = (node: HTMLElement, value: string) =>
  fireEvent.change(node, { target: { value } })
const reverse = () =>
  fireEvent.click(screen.getByRole("button", { name: m.timecodeToFrames }))
const forward = () =>
  fireEvent.click(screen.getByRole("button", { name: m.framesToTimecode }))

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("shows the DF result immediately and recalculates in either direction", () => {
  render(<TimecodeCalculator language="en" messages={m} />)
  expect(output().textContent).toBe("00:01:00;02")
  expect(screen.getByText(m.dropFrame)).toBeTruthy()
  change(frameRate(), "29.97-ndf")
  expect(output().textContent).toBe("00:01:00:00")
  expect(screen.getByText(m.nonDropFrame)).toBeTruthy()
  change(frameRate(), "24")
  expect(screen.queryByText(m.nonDropFrame)).toBeNull()
  change(frameRate(), "29.97-ndf")
  forward()
  reverse()
  expect((screen.getByLabelText(m.timecode) as HTMLInputElement).value).toBe(
    "00:01:00:00"
  )
  expect(output().textContent).toBe("1,800")
  change(screen.getByLabelText(m.timecode), "00020000")
  expect(output().textContent).toBe("3,600")
  forward()
  expect((screen.getByLabelText(m.frameCount) as HTMLInputElement).value).toBe(
    "3600"
  )
})

test("offers a valid label when numbers are skipped and recovers in place", () => {
  render(<TimecodeCalculator language="en" messages={m} />)
  reverse()
  const input = screen.getByLabelText(m.timecode)
  change(input, "00:01:00;00")
  expect(input.getAttribute("aria-invalid")).toBe("true")
  expect(screen.getByText(/00:01:00;02/)).toBeTruthy()
  expect(output().textContent).toBe("—")
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  change(input, "00:01:00;02")
  expect(input.getAttribute("aria-invalid")).toBe("false")
  expect(output().textContent).toBe("1,800")
  change(frameRate(), "29.97-ndf")
  expect(screen.getByText(/Match the timecode separator/)).toBeTruthy()
  fireEvent.click(example())
  expect(output().textContent).toBe("1,800")
})

test("keeps blank and partial input calm and explains invalid formats on blur", () => {
  render(<TimecodeCalculator language="en" messages={m} />)
  const frames = screen.getByLabelText(m.frameCount)
  change(frames, "")
  expect(output().textContent).toBe("—")
  expect(screen.getByText(m.framesHint)).toBeTruthy()
  change(frames, "1.5")
  fireEvent.blur(frames)
  expect(screen.getByText(/Enter a whole frame count.*2589407/)).toBeTruthy()
  change(frames, "1,")
  expect(screen.getByText(m.framesHint)).toBeTruthy()
  reverse()
  const timecode = screen.getByLabelText(m.timecode)
  change(timecode, "00:")
  expect(screen.getByText(/or eight digits/)).toBeTruthy()
  fireEvent.blur(timecode)
  expect(screen.getByText(/with hours 00–23/)).toBeTruthy()
  fireEvent.click(example())
  expect(output().textContent).toBe("1,800")
  forward()
  fireEvent.click(example())
  expect(output().textContent).toBe("00:01:00;02")
})

test("copies machine-ready values in each direction", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<TimecodeCalculator language="en" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await waitFor(() => expect(writeText).toHaveBeenCalledWith("00:01:00;02"))
  reverse()
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await waitFor(() => expect(writeText).toHaveBeenCalledWith("1800"))
  expect(screen.getByRole("button", { name: m.copied })).toBeTruthy()
})
