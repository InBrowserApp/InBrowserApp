import { applyCube, CubeError, parseCube } from "./cube"
import type { CubeLut } from "./cube"

export type Request =
  | { type: "parse"; file: File }
  | { type: "apply"; image: Uint8ClampedArray<ArrayBuffer>; lut: CubeLut }

export type Reply =
  | { type: "parsed"; lut: CubeLut }
  | { type: "applied"; pixels: Float32Array<ArrayBuffer> }
  | { type: "error"; code: "invalidLut" | "unsupportedLut" | "previewError" }

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    if (data.type === "parse") {
      const lut = parseCube(await data.file.text())
      self.postMessage({ type: "parsed", lut } satisfies Reply, {
        transfer: [lut.values.buffer],
      })
    } else {
      const pixels = applyCube(data.image, data.lut)
      self.postMessage({ type: "applied", pixels } satisfies Reply, {
        transfer: [pixels.buffer],
      })
    }
  } catch (error) {
    const code =
      error instanceof CubeError
        ? error.code
        : data.type === "parse"
          ? "invalidLut"
          : "previewError"
    self.postMessage({ type: "error", code } satisfies Reply)
  }
}
