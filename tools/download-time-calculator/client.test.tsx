import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import DownloadTimeCalculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function change(name: string, value: string) {
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
}

const estimate = () =>
  screen.getByRole("status", { name: m.estimate }).textContent
const copy = () => screen.getByRole("button", { name: m.copy })

test("updates when units change and copies only the current duration", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<DownloadTimeCalculator lang="en" messages={m} />)
  expect(estimate()).toBe("13\u00a0min 20\u00a0sec")
  expect(screen.getByText("100 Mbps = 12.5 MB/s")).toBeTruthy()
  change(m.speedUnit, "MB/s")
  expect(estimate()).toBe("1\u00a0min 40\u00a0sec")
  change(m.sizeUnit, "GiB")
  change(m.speedUnit, "MiB/s")
  change(m.speed, "10")
  expect(estimate()).toBe("17\u00a0min 4\u00a0sec")
  fireEvent.click(copy())
  expect(await screen.findByRole("button", { name: m.copied })).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith("17\u00a0min 4\u00a0sec")
  change(m.size, "0.001")
  expect(estimate()).toBe(m.underSecond)
  expect(copy()).toHaveProperty("disabled", false)
})

test("clears stale results on editing and recovers without losing the other field", () => {
  render(<DownloadTimeCalculator lang="en" messages={m} />)
  change(m.size, "")
  expect(estimate()).toBe("—")
  expect(screen.queryByText(m.error)).toBeNull()
  expect(copy()).toHaveProperty("disabled", true)
  change(m.size, "-1")
  expect(screen.getByLabelText(m.size).getAttribute("aria-invalid")).toBe(
    "true"
  )
  change(m.size, "1e30")
  expect(estimate()).toBe(m.tooLong)
  expect(copy()).toHaveProperty("disabled", true)
  change(m.size, "10")
  change(m.speed, "0")
  expect(screen.getByText(m.error)).toBeTruthy()
  expect(estimate()).toBe("—")
  change(m.speed, "20")
  expect(estimate()).toBe("1\u00a0hr 6\u00a0min 40\u00a0sec")
  expect(screen.getByLabelText(m.size)).toHaveProperty("value", "10")
})
