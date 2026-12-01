import type { Format } from "../core/formats"

export type Request = { source: string; format: Format }
export type Reply = { output: string } | { error: string }

async function minify({ source, format }: Request) {
  if (format === "html") {
    const { minifyHtml } = await import("../core/html")
    return minifyHtml(source)
  }

  const [esbuild, { default: wasmURL }] = await Promise.all([
    import("esbuild-wasm"),
    import("esbuild-wasm/esbuild.wasm?url"),
  ])
  await esbuild.initialize({ wasmURL, worker: false })
  const result = await esbuild.transform(source, {
    loader: format === "css" ? "css" : "js",
    minifyWhitespace: true,
    minifyIdentifiers: true,
    minifySyntax: format === "css",
    logOverride: { "css-syntax-error": "error" },
    legalComments: "inline",
  })
  return result.code.trimEnd()
}

self.addEventListener(
  "message",
  async (event: MessageEvent<Request>) => {
    try {
      const output = await minify(event.data)
      self.postMessage({ output } satisfies Reply)
    } catch (reason) {
      self.postMessage({ error: String(reason) } satisfies Reply)
    }
  },
  { once: true }
)
