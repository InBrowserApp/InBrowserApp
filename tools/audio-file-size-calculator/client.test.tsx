import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate, emptyFields, sample, type Mode } from "./core/audio"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
function run(
  input: Partial<typeof sample> = {},
  mode: Mode = "size",
  lang = "en"
) {
  return calculate({ ...sample, ...input }, mode, lang)
}
test("estimates packed stereo and multichannel PCM using the stored bits", () => {
  expect(run().result).toEqual({
    main: "1.0368 GB",
    binary: "988.76953 MiB",
    bitrate: "2,304 kbps",
    minute: "17.28 MB",
  })
  expect(run({ channels: "6" }).result?.binary).toBe("2.8967857 GiB")
  expect(
    run({ rate: 44100, depth: 16, hours: "", minutes: "1" }).result?.main
  ).toBe("10.584 MB")
})
test("uses combined kbps regardless of hidden PCM settings", () => {
  expect(run({ pcm: false, channels: "0" }).result?.main).toBe("57.6 MB")
  expect(
    run({ pcm: false, hours: "", seconds: "0,5" }, "size", "de").result?.main
  ).toBe("0,008 MB")
  expect(run({ pcm: false, hours: "", seconds: "0.0001" }).result?.main).toBe(
    "1.6E-6 MB"
  )
})
test("distinguishes binary storage and floors only the final seconds", () => {
  expect(run({ pcm: false }, "time").result?.main).toBe("17:21:40")
  expect(run({ unit: "GiB" }, "time").result?.main).toBe("01:02:08")
  expect(run({ unit: "MB", capacity: "1036.8" }, "time").result?.main).toBe(
    "01:00:00"
  )
  expect(run({ unit: "MB", capacity: "1036.79999" }, "time").result?.main).toBe(
    "00:59:59"
  )
  expect(run({ pcm: false, capacity: "10" }, "time").result?.main).toBe(
    "173:36:40"
  )
})
test("handles partial, invalid and zero input without stale results", () => {
  expect(run(emptyFields)).toEqual({ errors: {}, timeError: false })
  expect(run({ capacity: "" }, "time").result).toBeUndefined()
  expect(run({ hours: "0" }).timeError).toBe(true)
  for (const minutes of ["1.5", "-1", "abc", "1e2", "1".repeat(21)])
    expect(run({ minutes }).timeError).toBe(true)
  expect(run({ channels: "2.1", capacity: "0" }, "time").errors).toEqual({
    channels: "integer",
    capacity: "positive",
  })
  expect(run({ bitrate: "-2", pcm: false }).errors.bitrate).toBe("positive")
})
test("changes modes and format, preserves entries, clears and resets", () => {
  render(<Calculator lang="en" messages={m} />)
  const click = (label: string) => fireEvent.click(screen.getByText(label))
  click(m.encoded)
  click(m.time)
  expect(screen.getByText("17:21:40")).toBeTruthy()
  fireEvent.change(
    screen.getByRole("textbox", { name: m.bitrate + " (kbps)" }),
    {
      target: { value: "64" },
    }
  )
  click(m.size)
  expect(screen.getByText("28.8 MB")).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("1.0368 GB")).toBeTruthy()
})

test("flags only invalid duration fields and handles zero as a group", () => {
  expect(run({ hours: "", minutes: "-1" }).errors).toEqual({
    minutes: "timeError",
  })
  expect(run({ hours: "0", seconds: "0" }).errors).toEqual({
    hours: "timeError",
    seconds: "timeError",
  })
  render(<Calculator lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.minutes), {
    target: { value: "-1" },
  })
  expect(screen.getByLabelText(m.hours).getAttribute("aria-invalid")).toBe(
    "false"
  )
  expect(screen.getByLabelText(m.minutes).getAttribute("aria-invalid")).toBe(
    "true"
  )
})
