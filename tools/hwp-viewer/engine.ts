import init, { HwpDocument } from "@rhwp/core"
import wasmUrl from "@rhwp/core/rhwp_bg.wasm?gzip-url"
import { loadWasmSource } from "@workspace/hwp/wasm"
import { preflight } from "./preflight"
export { failure } from "./failure"
export type { Failure } from "./types"

export async function openEngine(
  bytes: Uint8Array,
  mode: "render" | "text" = "render"
) {
  preflight(bytes)
  if (mode === "render") {
    if (typeof OffscreenCanvas === "undefined")
      throw new Error("browserUnsupported")
    const context = new OffscreenCanvas(1, 1).getContext("2d")
    if (!context) throw new Error("browserUnsupported")
    Object.assign(globalThis, {
      measureTextWidth: (font: string, text: string) => {
        context.font = font
        return context.measureText(text).width
      },
    })
  }
  try {
    await init({ module_or_path: await loadWasmSource(wasmUrl) })
  } catch (cause) {
    throw new Error("engineUnavailable", { cause })
  }
  const document = new HwpDocument(bytes)
  if (!document.pageCount()) {
    document.free()
    throw new Error("empty")
  }
  return document
}
