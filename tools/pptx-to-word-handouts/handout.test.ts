import {
  loadPresentation,
  renderSlideImage,
} from "@tool/pptx-to-pdf-converter/presentation"
import { readSpeakerNotes } from "@workspace/pptx-markdown/notes"
import { strFromU8, unzipSync } from "fflate"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { createHandout } from "./handout"

vi.mock("@tool/pptx-to-pdf-converter/presentation", () => ({
  loadPresentation: vi.fn(),
  renderSlideImage: vi.fn(),
  failure: () => ({ code: "invalid" }),
}))
vi.mock("@workspace/pptx-markdown/notes", () => ({ readSpeakerNotes: vi.fn() }))

type Presentation = Awaited<ReturnType<typeof loadPresentation>>
const image = new Blob(
  [
    Uint8Array.from(
      atob(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jCbcAAAAASUVORK5CYII="
      ),
      (character) => character.charCodeAt(0)
    ),
  ],
  { type: "image/png" }
)

function arrange(hidden = [1]) {
  const controller = new AbortController()
  const progress = vi.fn()
  const source = {
    slideCount: 3,
    slideWidth: 9144000,
    slideHeight: 5143500,
    isHidden: vi.fn((index: number) => hidden.includes(index)),
    waitUntilLayoutComplete: vi.fn().mockResolvedValue(undefined),
    destroy: vi.fn(),
  }
  vi.mocked(loadPresentation).mockResolvedValue(
    source as unknown as Presentation
  )
  vi.mocked(renderSlideImage).mockResolvedValue(image)
  vi.mocked(readSpeakerNotes).mockImplementation((_bytes, indices) =>
    indices.map(
      (index) =>
        ["Bring a map\nCheck the projector", "Hidden note", ""][index] ?? ""
    )
  )
  const options = {
    file: new File(["presentation"], "Workshop.pptx"),
    lang: "en",
    labels: { slide: "Slide {number}", notes: "Notes" },
    signal: controller.signal,
    progress,
  }
  return { source, controller, progress, options }
}

async function xml(file: Blob) {
  return strFromU8(
    unzipSync(new Uint8Array(await file.arrayBuffer()))["word/document.xml"]!
  )
}

beforeEach(() => vi.resetAllMocks())

describe("createHandout", () => {
  it("renders visible slides in order and writes editable speaker notes when requested", async () => {
    const { source, options, progress } = arrange()
    const result = await createHandout({ ...options, includeNotes: true })
    expect(result.kind).toBe("ready")
    if (result.kind !== "ready") return
    const document = await xml(result.file)
    expect(document).toContain("Slide 1")
    expect(document).toContain("Slide 3")
    expect(document).not.toContain("Slide 2")
    expect(document).toContain("Bring a map")
    expect(document).toContain("Check the projector")
    expect(document).not.toContain("Hidden note")
    expect(document.match(/<wp:inline\b/g)).toHaveLength(2)
    expect(document.match(/<w:pageBreakBefore\b/g)).toHaveLength(1)
    expect(document).toContain("<w:pBdr>")
    expect(readSpeakerNotes).toHaveBeenCalledWith(
      expect.any(Uint8Array),
      [0, 2]
    )
    expect(
      vi.mocked(renderSlideImage).mock.calls.map(([, index]) => index)
    ).toEqual([0, 2])
    expect(progress.mock.calls).toEqual([
      [{ kind: "rendering", done: 1, total: 2 }],
      [{ kind: "rendering", done: 2, total: 2 }],
      [{ kind: "writing" }],
    ])
    expect(source.destroy).toHaveBeenCalledOnce()
  })

  it("leaves writing space and does not read speaker notes by default", async () => {
    const { options } = arrange()
    const result = await createHandout({ ...options, includeNotes: false })
    expect(result.kind).toBe("ready")
    if (result.kind !== "ready") return
    const document = await xml(result.file)
    expect(document).not.toContain("Bring a map")
    expect(document.match(/<w:pBdr>/g)).toHaveLength(10)
    expect(readSpeakerNotes).not.toHaveBeenCalled()
  })

  it("reports a presentation with only hidden slides", async () => {
    const { source, options } = arrange([0, 1, 2])
    expect(await createHandout({ ...options, includeNotes: true })).toEqual({
      kind: "noSlides",
    })
    expect(renderSlideImage).not.toHaveBeenCalled()
    expect(source.destroy).toHaveBeenCalledOnce()
  })

  it("releases the renderer and stops before writing if canceled", async () => {
    const { source, controller, progress, options } = arrange()
    vi.mocked(renderSlideImage).mockImplementationOnce(async () => {
      controller.abort()
      return image
    })
    await expect(
      createHandout({ ...options, includeNotes: false })
    ).rejects.toMatchObject({ name: "AbortError" })
    expect(renderSlideImage).toHaveBeenCalledOnce()
    expect(progress).not.toHaveBeenCalledWith({ kind: "writing" })
    expect(source.destroy).toHaveBeenCalledOnce()
  })
})
