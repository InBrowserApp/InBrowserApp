import {
  ConfigurationFiles,
  initializeImageMagick,
} from "@imagemagick/magick-wasm"
import wasmUrl from "@imagemagick/magick-wasm/magick.wasm?url"
import { compressGif, type Mode } from "./core/compression"

export type Request = { file: File; mode: Mode }
export type Result =
  | { kind: "success"; blob: Blob }
  | { kind: "same" | "failed" }

self.onmessage = async ({ data: { file, mode } }: MessageEvent<Request>) => {
  const reply = (result: Result) => self.postMessage(result)
  try {
    const bytes = new Uint8Array(await file.arrayBuffer())
    const configuration = ConfigurationFiles.default
    configuration.policy.data = `<policymap>
      <policy domain="delegate" rights="none" pattern="*"/>
      <policy domain="filter" rights="none" pattern="*"/>
      <policy domain="resource" name="memory" value="512MiB"/>
      <policy domain="resource" name="map" value="0"/>
      <policy domain="resource" name="disk" value="0"/>
      <policy domain="coder" rights="none" pattern="*"/>
      <policy domain="coder" rights="read|write" pattern="GIF"/>
      <policy domain="path" rights="none" pattern="*"/>
      <policy domain="path" rights="read|write" pattern="/tmp/magick-*"/>
    </policymap>`
    await initializeImageMagick(
      new URL(wasmUrl, import.meta.url),
      configuration
    )
    const compressed = compressGif(bytes, mode)
    reply(
      compressed
        ? {
            kind: "success",
            blob: new Blob([compressed], { type: "image/gif" }),
          }
        : { kind: "same" }
    )
  } catch {
    reply({ kind: "failed" })
  }
}
