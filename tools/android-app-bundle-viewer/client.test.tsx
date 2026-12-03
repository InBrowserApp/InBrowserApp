import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { inspectBundle } from "./inspect"

vi.mock("./inspect", () => ({ inspectBundle: vi.fn() }))
vi.mock("./example", () => ({
  sampleBundle: async () => new File(["sample"], "trail-notes.aab"),
}))

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

it("displays the sample and resets to the drop area on close", async () => {
  vi.mocked(inspectBundle).mockResolvedValue({
    packageName: "com.example.trailnotes",
    versionName: "1.4.0",
    versionCode: "10400",
    minSdk: undefined,
    targetSdk: undefined,
    modules: [
      { name: "base", abis: [] },
      { name: "offline_maps", abis: ["arm64-v8a"] },
    ],
  })
  render(<Client messages={m} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  expect(await screen.findByText("com.example.trailnotes")).toBeTruthy()
  expect(screen.getByText("arm64-v8a")).toBeTruthy()
  expect(screen.getByText(m.noAbis)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(screen.getByText(m.drop)).toBeTruthy()
  expect(screen.queryByText("com.example.trailnotes")).toBeNull()
})

it("preserves the bad filename and accepts a replacement", async () => {
  vi.mocked(inspectBundle)
    .mockRejectedValueOnce(new Error("Invalid bundle"))
    .mockResolvedValueOnce({
      packageName: "com.example.release",
      versionName: undefined,
      versionCode: undefined,
      minSdk: undefined,
      targetSdk: undefined,
      modules: [{ name: "base", abis: [] }],
    })
  const { container } = render(<Client messages={m} lang="en" />)
  const picker = container.querySelector("input[type=file]")!
  fireEvent.change(picker, {
    target: { files: [new File(["bad"], "bad.aab")] },
  })
  expect(await screen.findByText(m.invalid)).toBeTruthy()
  expect(screen.getByText("bad.aab")).toBeTruthy()
  fireEvent.change(picker, {
    target: { files: [new File(["ok"], "release.aab")] },
  })
  expect(await screen.findByText("com.example.release")).toBeTruthy()
  expect(screen.queryByText(m.invalid)).toBeNull()
})
