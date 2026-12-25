import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import VideoBitrateCalculator from "./client"
import { blank, calculate, example } from "./core/bitrate"
import m from "./messages/en.json"

afterEach(cleanup)

test("reserves all audio bits before flooring the encoder setting", () => {
  const { result } = calculate("video", example, "en")
  expect(result?.video.toString()).toBe("1872")
  expect(result?.audioSize.toString()).toBe("9.6")
  expect(result?.size.toString()).toBe("150")
  expect(
    calculate(
      "video",
      { ...example, size: "0,15", sizeUnit: "GB", seconds: "0,1" },
      "de"
    ).result?.video.toString()
  ).toBe("1871")
  expect(calculate("video", { ...example, size: "9.6" }, "en").budget).toBe(
    true
  )
  expect(
    calculate(
      "video",
      { ...example, size: "9.675" },
      "en"
    ).result?.video.toString()
  ).toBe("1")
})

test("converts Mbps, handles silent recordings and accepts sub-kbps input", () => {
  const clip = {
    ...blank,
    hours: "1",
    video: "8",
    rateUnit: "Mbps",
    audio: "128",
  }
  expect(calculate("size", clip, "en").result?.size.toString()).toBe("3657.6")
  expect(
    calculate(
      "size",
      { ...clip, video: "0.5", rateUnit: "kbps", audio: "0" },
      "en"
    ).result?.size.toString()
  ).toBe("0.225")
})

test("distinguishes absent, zero, fractional and malformed fields", () => {
  expect(calculate("video", blank, "en").timeError).toBe(false)
  for (const minutes of ["-1", "0", "2.4", "abc", "1e4", "1".repeat(21)]) {
    expect(calculate("video", { ...example, minutes }, "en").timeError).toBe(
      true
    )
  }
  expect(
    calculate("video", { ...example, audio: "", size: "" }, "en").result
  ).toBeUndefined()
  expect(
    calculate("video", { ...example, size: "" }, "en").result
  ).toBeUndefined()
  expect(
    calculate("video", { ...example, audio: "-1", size: "0" }, "en").invalid
  ).toEqual(new Set(["audio", "size"]))
  expect(
    calculate("size", { ...example, video: "0" }, "en").invalid.has("video")
  ).toBe(true)
})

test("clears stale results when the size cannot fit audio and recovers after editing", () => {
  render(<VideoBitrateCalculator messages={m} lang="en" />)
  const button = (name: string) => screen.getByRole("button", { name })
  const status = () => screen.getByRole("status").textContent
  expect(status()).toContain("1,872 kbps")
  fireEvent.change(screen.getByLabelText(m.target), { target: { value: "8" } })
  expect(status()).toContain(m.budget)
  expect((button(m.copy) as HTMLButtonElement).disabled).toBe(true)
  fireEvent.change(screen.getByLabelText(m.audio), { target: { value: "0" } })
  expect(status()).toContain("106 kbps")
  fireEvent.click(button(m.clear))
  expect(status()).toContain(m.prompt)
  fireEvent.click(button(m.size))
  fireEvent.click(button(m.example))
  expect(status()).toContain("150 MB")
})

test("carries the computed rate to an empty field and preserves manual values and units", () => {
  render(<VideoBitrateCalculator messages={m} lang="en" />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const mode = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  change(m.target, "75")
  mode(m.size)
  expect((screen.getByLabelText(m.video) as HTMLInputElement).value).toBe("872")
  expect(screen.getByRole("status").textContent).toContain("75 MB")
  mode(m.video)
  change(m.target, "90")
  mode(m.size)
  expect((screen.getByLabelText(m.video) as HTMLInputElement).value).toBe(
    "1072"
  )
  change(m.rateUnit, "Mbps")
  change(m.video, "8")
  mode(m.video)
  expect((screen.getByLabelText(m.target) as HTMLInputElement).value).toBe("90")
  mode(m.size)
  expect((screen.getByLabelText(m.video) as HTMLInputElement).value).toBe("8")
  expect((screen.getByLabelText(m.rateUnit) as HTMLSelectElement).value).toBe(
    "Mbps"
  )
  mode(m.clear)
  mode(m.example)
  change(m.video, "2000")
  mode(m.video)
  expect((screen.getByLabelText(m.target) as HTMLInputElement).value).toBe(
    "159.6"
  )
})
