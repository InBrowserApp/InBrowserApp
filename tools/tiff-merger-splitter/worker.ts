import {
  ConfigurationFiles,
  initializeImageMagick,
} from "@imagemagick/magick-wasm"
import wasmUrl from "@imagemagick/magick-wasm/magick.wasm?url"
import { exportPages, inspectTiff, mergeTiffs } from "./core/tiff"

export type Request =
  | { kind: "inspect"; files: File[] }
  | { kind: "merge"; files: File[] }
  | { kind: "extract"; file: File; pages: number[]; separate: boolean }

export type Result = number[] | Blob

async function work(request: Request): Promise<Result> {
  if (request.kind === "inspect") {
    const counts: number[] = []
    for (const file of request.files) {
      try {
        counts.push(inspectTiff(new Uint8Array(await file.arrayBuffer())))
      } catch {
        counts.push(0)
      }
    }
    return counts
  }
  if (request.kind === "merge") return mergeTiffs(request.files)
  return exportPages(request.file, request.pages, request.separate)
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    const configuration = ConfigurationFiles.default
    configuration.policy.data = `<policymap>
      <policy domain="delegate" rights="none" pattern="*"/>
      <policy domain="filter" rights="none" pattern="*"/>
      <policy domain="coder" rights="none" pattern="*"/>
      <policy domain="coder" rights="read|write" pattern="TIFF"/>
      <policy domain="resource" name="memory" value="512MiB"/>
      <policy domain="resource" name="map" value="0"/>
      <policy domain="resource" name="disk" value="0"/>
      <policy domain="path" rights="none" pattern="*"/>
      <policy domain="path" rights="read|write" pattern="/tmp/magick-*"/>
    </policymap>`
    await initializeImageMagick(
      new URL(wasmUrl, import.meta.url),
      configuration
    )
    self.postMessage(await work(data))
  } catch {
    self.postMessage(null)
  }
}
