import { afterEach, expect, test, vi } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import Client from "./client"
import { convert } from "./convert"
import { ConversionError, limit } from "./types"
import m from "./messages/en.json"

vi.mock("./convert", () => ({ convert: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.resetAllMocks()
})

function setup() {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:deck")
  const { container } = render(<Client lang="en" messages={m} />)
  return (file = new File(["pdf"], "Test.PDF")) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
}

test("previews the slides and replaces the deck when the layout changes", async () => {
  vi.mocked(convert).mockImplementation(
    async (_file, _layout, _signal, report, label) => {
      expect(label(1, 2)).toBe("Slide 1 of 2")
      report({ page: 1, total: 2 })
      report("saving")
      return { images: ["one", "two"], file: new Blob(), ratio: 1 }
    }
  )
  setup()()
  expect((await screen.findByRole("link")).getAttribute("download")).toBe(
    "Test.pptx"
  )
  fireEvent.click(screen.getByLabelText(m.next))
  expect(screen.getByAltText("Slide 2 of 2").getAttribute("src")).toBe("two")
  fireEvent.click(screen.getByLabelText(m.previous))
  expect(screen.getByAltText("Slide 1 of 2").getAttribute("src")).toBe("one")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "wide" } })
  await screen.findByRole("link")
  expect(vi.mocked(convert).mock.calls.map((c) => c[1])).toEqual([
    "match",
    "wide",
  ])
  fireEvent.click(screen.getByLabelText(m.clear))
  expect(screen.queryByRole("link")).toBeNull()
})
test("reports limits, bad files and the page that failed", async () => {
  const choose = setup()
  const large = new File([], "large.pdf")
  Object.defineProperty(large, "size", { value: limit + 1 })
  choose(large)
  await screen.findByText(m.limit)
  choose(new File(["text"], "file.txt"))
  await screen.findByText(m.invalid)
  choose(new File([], "file.pdf"))
  expect(convert).not.toHaveBeenCalled()
  vi.mocked(convert)
    .mockRejectedValueOnce(new ConversionError("pageError", 3))
    .mockRejectedValueOnce(new ConversionError("encrypted"))
    .mockRejectedValueOnce(new Error())
  choose()
  await screen.findByText(m.pageError.replace("{page}", "3"))
  choose()
  await screen.findByText(m.encrypted)
  choose()
  await screen.findByText(m.invalid)
})
test("cancels in-flight work without showing an error", async () => {
  vi.mocked(convert).mockImplementation(
    (_f, _l, signal, report) =>
      new Promise((_, reject) => {
        report("saving")
        signal.addEventListener("abort", () => reject(signal.reason))
      })
  )
  setup()()
  await screen.findByText(m.saving)
  fireEvent.click(screen.getByLabelText(m.cancel))
  expect(vi.mocked(convert).mock.calls[0]![2].aborted).toBe(true)
  await screen.findByText(m.open)
  expect(screen.queryByRole("alert")).toBeNull()
})

test("keeps the same single-page file ready on reselection", async () => {
  vi.mocked(convert).mockResolvedValue({
    images: ["one"],
    file: new Blob(),
    ratio: 1,
  })
  const choose = setup()
  const file = new File(["pdf"], "single.pdf")
  choose(file)
  await screen.findByRole("link")
  choose(file)
  expect(screen.getByRole("link").getAttribute("download")).toBe("single.pptx")
  expect(screen.queryByLabelText(m.next)).toBeNull()
  expect(convert).toHaveBeenCalledOnce()
})
