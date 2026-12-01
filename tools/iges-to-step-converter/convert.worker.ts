import initialize from "opencascade.js/dist/opencascade.wasm.js"
import wasmUrl from "opencascade.js/dist/opencascade.wasm.wasm?gzip-url"
import { convertIges } from "./convert"

async function loadKernel() {
  const response = await fetch(wasmUrl)
  if (!response.ok || !response.body) throw new Error("CAD engine unavailable")
  const stream = response.body.pipeThrough(new DecompressionStream("gzip"))
  const wasmBinary = new Uint8Array(await new Response(stream).arrayBuffer())
  return initialize({
    wasmBinary,
    print: () => {},
    printErr: () => {},
  })
}

self.onmessage = async ({ data }: MessageEvent<File>) => {
  try {
    const [kernel, bytes] = await Promise.all([
      loadKernel(),
      data.arrayBuffer(),
    ])
    self.postMessage(convertIges(kernel, new Uint8Array(bytes)))
  } catch {
    self.postMessage(null)
  }
}
