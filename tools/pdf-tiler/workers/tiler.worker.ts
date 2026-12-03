import { buildLayout } from "../core/layout"
import { openPdf, tilePdf } from "../core/pdf"

import type { Request, Response } from "../worker-client"

let source: Awaited<ReturnType<typeof openPdf>>

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  function reply(response: Response) {
    self.postMessage(response)
  }

  if (data.file) {
    try {
      source = await openPdf(await data.file.arrayBuffer())
      const pages = source.pages.map(({ width, height }) => ({ width, height }))
      reply({ pages })
    } catch {
      reply({ error: "invalidPdf" })
    }
    return
  }

  try {
    const layout = buildLayout(source.pages, data.settings)
    if ("error" in layout) {
      reply(layout)
      return
    }
    const bytes = await tilePdf(source, layout, data.settings)
    const pdf = new Blob([new Uint8Array(bytes)], { type: "application/pdf" })
    reply({ pdf })
  } catch {
    reply({ error: "failed" })
  }
}
