import { expect, test, vi } from "vitest"
import { loadScanner, scanFile } from "./scan"

const { prepare, purge, read } = vi.hoisted(() => ({
  prepare: vi.fn(),
  purge: vi.fn(),
  read: vi.fn(),
}))

vi.mock("zxing-wasm/reader", () => ({
  prepareZXingModule: prepare,
  purgeZXingModule: purge,
  readBarcodes: read,
  formatToLabel: () => "QR Code",
}))

test("clears a rejected WASM load so the next scan can retry", async () => {
  prepare.mockRejectedValueOnce(new Error("load failed"))
  await expect(loadScanner()).rejects.toThrow("load failed")
  expect(purge).toHaveBeenCalledOnce()

  prepare.mockResolvedValueOnce(undefined)
  await expect(loadScanner()).resolves.toBeUndefined()
  expect(prepare).toHaveBeenCalledTimes(2)
})

test("keeps a corrupt image on the report without sending it to the decoder", async () => {
  vi.stubGlobal(
    "createImageBitmap",
    vi.fn().mockRejectedValueOnce(new Error("bad image"))
  )
  try {
    const onRows = vi.fn()
    await scanFile(
      new File(["bad"], "label.png"),
      new AbortController().signal,
      onRows
    )
    expect(onRows).toHaveBeenCalledWith([
      { filename: "label.png", page: null, status: "failed" },
    ])
    expect(read).not.toHaveBeenCalled()
  } finally {
    vi.unstubAllGlobals()
  }
})
