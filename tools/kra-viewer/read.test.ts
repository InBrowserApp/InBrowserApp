import { createZip } from "@workspace/archive/write-zip"
import { expect, test } from "vitest"
import { readComposite } from "./read"

const png = Uint8Array.from(
  atob(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jAtkAAAAASUVORK5CYII="
  ),
  (byte) => byte.charCodeAt(0)
)

async function archive(mime: string, image?: Uint8Array<ArrayBuffer>) {
  const entries = [
    { path: "mimetype", file: new File([mime], "mimetype") },
    { path: "preview.png", file: new File([png], "preview.png") },
  ]
  if (image)
    entries.push({
      path: "mergedimage.png",
      file: new File([image], "mergedimage.png"),
    })
  const blob = await createZip(
    entries,
    0,
    new AbortController().signal,
    () => {}
  )
  return new File([blob], "test.zip")
}

test("reads the saved composite by archive contents and preserves the original PNG bytes", async () => {
  const image = await readComposite(await archive("application/x-krita", png))
  expect(image).toBeInstanceOf(Blob)
  expect(new Uint8Array(await (image as Blob).arrayBuffer())).toEqual(png)
})

test("recognizes Krita documents without a saved composite", async () => {
  expect(await readComposite(await archive("application/x-krita"))).toBe(
    "missing"
  )
})

test("rejects other ZIP containers with a merged image and invalid PNG entries", async () => {
  await expect(
    readComposite(await archive("image/openraster", png))
  ).rejects.toThrow("Expected a Krita archive")
  await expect(
    readComposite(await archive("application/x-krita", new Uint8Array([0])))
  ).rejects.toThrow("Expected PNG data")
})
