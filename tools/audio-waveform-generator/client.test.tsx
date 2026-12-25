import { afterEach, expect, test, vi } from "vitest"
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { decodeShortAudio } from "@workspace/pcm-audio/decode"
import AudioWaveformGenerator from "./client"
import { Editor } from "./editor"
import m from "./messages/en.json"

vi.mock("@workspace/pcm-audio/decode", () => ({ decodeShortAudio: vi.fn() }))
afterEach(cleanup)
const file = new File(["data"], "test.wav")
test("an older decode cannot overwrite the latest error", async () => {
  let finish!: (value: "unsupported") => void
  const old = new Promise<"unsupported">((resolve) => {
    finish = resolve
  })
  vi.mocked(decodeShortAudio)
    .mockReturnValueOnce(old)
    .mockRejectedValueOnce(new Error())
  const { container } = render(<AudioWaveformGenerator messages={m} />)
  const picker = container.querySelector("input[type=file]")!
  for (const f of [file, new File(["invalid"], "other.wav")])
    fireEvent.change(picker, { target: { files: [f] } })
  expect(await screen.findByRole("alert")).toHaveProperty(
    "textContent",
    m.error
  )
  await act(async () => finish("unsupported"))
  expect(screen.getByRole("alert")).toHaveProperty("textContent", m.error)
})
test("switches between transparent and solid backgrounds and guards invisible exports", () => {
  render(
    <Editor levels={new Float32Array(2400).fill(1)} messages={m} file={file} />
  )
  const svg = screen.getByRole("img")
  expect(svg.querySelector("rect")).toBeNull()
  fireEvent.click(screen.getByLabelText(m.transparent))
  expect(svg.querySelector("rect")?.getAttribute("fill")).toBe("#ffffff")
  fireEvent.change(screen.getByLabelText(m.color), {
    target: { value: "#ffffff" },
  })
  expect(screen.getByRole("alert")).toHaveProperty("textContent", m.contrast)
  expect(screen.getByRole("button", { name: m.svg })).toHaveProperty(
    "disabled",
    true
  )
  fireEvent.click(screen.getByLabelText(m.transparent))
  expect(screen.getByRole("button", { name: m.png })).toHaveProperty(
    "disabled",
    false
  )
})
