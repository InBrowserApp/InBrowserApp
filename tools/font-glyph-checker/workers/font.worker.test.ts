// @vitest-environment node
import { readFileSync } from "node:fs"
import { readPreferredUnicodeCoverage } from "@workspace/font-data"
import { afterEach, expect, it, vi } from "vitest"
import type { FontResponse } from "./font.worker"

afterEach(() => vi.unstubAllGlobals())

it("sends compact Unicode maps for the supported font containers", async () => {
  const worker = {
    postMessage: vi.fn(),
    onmessage: undefined as
      | ((event: { data: File }) => Promise<void>)
      | undefined,
  }
  vi.stubGlobal("self", worker)
  await import("./font.worker")
  for (const name of ["static.ttf", "cff.otf", "static.woff", "static.woff2"]) {
    const bytes = readFileSync(
      new URL(`../../font-subset-generator/fixtures/${name}`, import.meta.url)
    )
    await worker.onmessage!({ data: new File([new Uint8Array(bytes)], name) })
    const result = worker.postMessage.mock.lastCall?.[0] as FontResponse
    if ("error" in result) throw new Error(`Failed to parse ${name}`)
    const has = readPreferredUnicodeCoverage(
      new DataView(result.cmap),
      result.glyphCount
    )
    expect(has(65)).toBe(true)
    expect(has(0x6f22)).toBe(false)
    expect(result.cmap.byteLength).toBeLessThan(bytes.byteLength)
  }
  const noCmap = new DataView(new ArrayBuffer(28))
  noCmap.setUint32(0, 0x00010000)
  noCmap.setUint16(4, 1)
  await worker.onmessage!({
    data: new File([noCmap.buffer], "missing-cmap.ttf"),
  })
  expect(worker.postMessage).toHaveBeenLastCalledWith({ error: true })
  await worker.onmessage!({ data: new File(["invalid"], "invalid.ttf") })
  expect(worker.postMessage).toHaveBeenLastCalledWith({ error: true })
})
