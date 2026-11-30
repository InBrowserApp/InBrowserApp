import { openStl, previewSource, scaleStl } from "./geometry"
import type { Options } from "./geometry"

self.addEventListener(
  "message",
  async ({ data }: MessageEvent<{ file: File; settings?: Options }>) => {
    const { file, settings } = data
    try {
      const mesh = await openStl(file)
      if (!settings) {
        const source = previewSource(mesh)
        self.postMessage(source, { transfer: [source.positions.buffer] })
        return
      }
      if (settings.action === "scale") {
        self.postMessage(scaleStl(mesh, settings.factor))
        return
      }
      const [{ default: createManifold }, { default: wasm }, { cutStl }] =
        await Promise.all([
          import("manifold-3d"),
          import("manifold-3d/manifold.wasm?url"),
          import("./cut"),
        ])
      const kernel = await createManifold({ locateFile: () => wasm })
      kernel.setup()
      const result = cutStl(kernel, mesh, settings.axis, settings.position)
      const transfer =
        result.kind === "cut"
          ? [result.positive.positions.buffer, result.negative.positions.buffer]
          : []
      self.postMessage(result, { transfer })
    } catch {
      self.postMessage(null)
    }
  }
)
