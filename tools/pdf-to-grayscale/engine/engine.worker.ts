// oxlint-disable-next-line import/default -- Vite supplies the generated loader URL.
import loaderUrl from "./generated/grayscale.mjs?url"
// oxlint-disable-next-line import/default -- Vite supplies the compressed binary URL.
import wasmUrl from "./generated/grayscale.bin?url"
import type { Request, Result } from "./protocol"

type Engine = {
  FS: {
    writeFile: (path: string, bytes: Uint8Array) => void
    readFile: (path: string) => Uint8Array<ArrayBuffer>
  }
  ccall: (
    name: "convert_grayscale",
    kind: "string",
    types: ["string"],
    args: [string]
  ) => string
}

type Report = {
  ok: boolean
  error?: string
  imagesKept: number
  shadingsKept: number
  inlineKept: number
  contentKept: number
  signatures: number
}

async function convert({ bytes, pages }: Request): Promise<Result> {
  const response = await fetch(wasmUrl)
  if (!response.ok || !response.body) return { status: "convertError" }
  const [wasmBinary, { default: load }] = await Promise.all([
    new Response(
      response.body.pipeThrough(new DecompressionStream("gzip"))
    ).arrayBuffer(),
    import(/* @vite-ignore */ loaderUrl) as Promise<{
      default: (options: { wasmBinary: ArrayBuffer }) => Promise<Engine>
    }>,
  ])
  const engine = await load({ wasmBinary })
  engine.FS.writeFile("/input.pdf", new Uint8Array(bytes))
  const report: Report = JSON.parse(
    engine.ccall("convert_grayscale", "string", ["string"], [pages.join(" ")])
  )
  if (!report.ok) {
    return {
      status: report.error === "password" ? "protected" : "convertError",
    }
  }

  return {
    status: "ready",
    bytes: engine.FS.readFile("/output.pdf").buffer,
    remainingColor:
      report.imagesKept +
        report.shadingsKept +
        report.inlineKept +
        report.contentKept >
      0,
    signed: report.signatures > 0,
  }
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    const result = await convert(data)
    if (result.status === "ready")
      self.postMessage(result, { transfer: [result.bytes] })
    else self.postMessage(result)
  } catch {
    self.postMessage({ status: "convertError" } satisfies Result)
  }
}
