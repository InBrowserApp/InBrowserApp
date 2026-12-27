// @vitest-environment node
import { expect, it, vi } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import * as archive from "@workspace/archive/zip"
import { openFiles } from "./open"
const file = (value: unknown) => new File([JSON.stringify(value)], "note.json")
const open = (...files: File[]) => openFiles({ files, untitled: "Untitled" })
async function zip(items: Record<string, File>) {
  const blob = await createZip(
    Object.entries(items).map(([path, file]) => ({ path, file })),
    0,
    new AbortController().signal,
    () => {}
  )
  return new File([blob], "Takeout.zip")
}
const note = {
  title: "Trip",
  createdTimestampUsec: 1704067200000000,
  isArchived: true,
  isPinned: true,
  userEditedTimestampUsec: 1704153600000000,
}
it("retains dates, status, escaped text, labels and checklist order", async () => {
  const batch = await open(
    file({
      ...note,
      title: "Plan / trip",
      labels: [{ name: 'a: "b"' }, {}],
      textContent: "<img>\nlist",
      listContent: [
        null,
        { text: "Train", isChecked: true },
        { text: "Shoes\nBoots" },
      ],
    }),
    file({ isTrashed: false, textContent: "No title" }),
    file({ isTrashed: false }),
    file({ ...note, isTrashed: true }),
    new File(["{"], "broken.json")
  )
  if (typeof batch === "string") throw Error(batch)
  expect(batch.skipped).toBe(3)
  expect(batch.notes.map((n) => n.file.name)).toEqual([
    "0001-Plan - trip.md",
    "0002-Untitled.md",
  ])
  const text = await batch.notes[0]!.file.text()
  expect(text).toContain("labels: " + JSON.stringify(['a: "b"']))
  expect(text).toContain(
    "created: 2024-01-01T00:00:00.000Z\nupdated: 2024-01-02T00:00:00.000Z\narchived: true\npinned: true"
  )
  expect(text).toContain(
    "\\<img\\>  \nlist\n\n- [x] Train\n- [ ] Shoes  \n  Boots"
  )
})
it("links only same-folder attachments and writes shared media once", async () => {
  const photo = { filePath: "clip.PNG" }
  const input = await zip({
    "Takeout/Keep/a.json": file({
      ...note,
      attachments: [
        photo,
        { filePath: "voice.amr" },
        { filePath: "../private.png" },
        { filePath: "doc.html" },
        null,
      ],
    }),
    "Takeout/Keep/b.json": file({ ...note, attachments: [photo] }),
    "Takeout/Keep/clip.PNG": new File(["picture"], "p"),
    "Takeout/Keep/voice.amr": new File(["sound"], "s"),
    "Takeout/Keep/doc.html": file(note),
    "Takeout/Other/c.json": file(note),
    "Takeout/private.png": file(note),
  })
  const batch = await open(input)
  if (typeof batch === "string") throw Error(batch)
  expect(batch.notes).toHaveLength(2)
  expect(batch.missing).toBe(3)
  expect(batch.media.map((f) => f.name)).toEqual(["1.png", "2.amr"])
  expect(await batch.media[0]!.text()).toBe("picture")
  expect(await batch.notes[0]!.file.text()).toContain(
    "![1.png](media/1.png)\n\n[2.amr](media/2.amr)"
  )
  expect(await batch.notes[1]!.file.text()).toContain("![1.png](media/1.png)")
  expect(await open(input, file(note))).toBe("invalid")
})
it("identifies absent media and ignores unrelated or empty data", async () => {
  expect(
    await open(file({ ...note, attachments: [{ filePath: "no.jpg" }] }))
  ).toMatchObject({ missing: 1, media: [] })
  expect(await open(file(null), file({ title: "not Keep" }))).toBe("empty")
  expect(
    await open(file({ isTrashed: false, listContent: [{ text: "Read" }] }))
  ).toMatchObject({ notes: [{ title: "Untitled" }] })
  expect(
    await open(
      await zip({
        "Keep/x.json": file({
          ...note,
          title: "",
          attachments: [{ filePath: "a.jpg" }],
        }),
        "Keep/a.jpg": file(0),
      })
    )
  ).toMatchObject({ notes: [{ title: "Untitled" }] })
})
it("checks declared sizes before extracting large files", async () => {
  const big = file(note)
  Object.defineProperty(big, "size", { value: 67108865 })
  expect(await open(big)).toBe("large")
  expect(await open(...Array(10001).fill(file(note)))).toBe("large")
  const dispose = vi.fn()
  const reader = vi.spyOn(archive, "openZipArchive").mockResolvedValue({
    format: "zip",
    entries: ["x.json", "a.png"].map((path) => ({
      path,
      kind: "file" as const,
      size: path === "a.png" ? 210000000 : 100,
      extension: "",
      modifiedAt: null,
      compressedSize: null,
    })),
    readEntry: async () =>
      file({ ...note, attachments: [{ filePath: "a.png" }] }),
    dispose,
  })
  try {
    expect(await open(new File([], "big.zip"))).toBe("large")
    expect(dispose).toHaveBeenCalled()
  } finally {
    reader.mockRestore()
  }
})
it("reports archive errors without exposing note content", async () => {
  const job = { postMessage: vi.fn(), onmessage: async (_event: unknown) => {} }
  vi.stubGlobal("self", job)
  try {
    await import("../worker")
    const send = (input: File) =>
      job.onmessage({ data: { files: [input], untitled: "Untitled" } })
    await send(new File(["secret"], "broken.zip"))
    expect(job.postMessage).toHaveBeenCalledWith("invalid")
    await send(file(note))
    expect(job.postMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({ skipped: 0 })
    )
  } finally {
    vi.unstubAllGlobals()
  }
})
it("distinguishes unavailable media from an unusable checklist", async () => {
  const photo = file({
    isTrashed: false,
    attachments: [{ filePath: "missing.png" }],
  })
  expect(await open(photo)).toBe("mediaOnly")
  expect(await open(await zip({ "Keep/photo.json": photo }))).toBe("mediaOnly")
  expect(
    await open(file({ isTrashed: false, listContent: [null, { text: "  " }] }))
  ).toBe("empty")
})
it("preserves literal heading markers and HTML entities", async () => {
  const batch = await open(
    file({ ...note, title: "Plan #", textContent: "AT&amp;T\nChapter\n=" })
  )
  if (typeof batch === "string") throw Error(batch)
  expect(await batch.notes[0]!.file.text()).toContain(
    "# Plan \\#\n\nAT\\&amp;T  \nChapter  \n\\="
  )
})
