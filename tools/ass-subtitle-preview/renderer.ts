import JASSUB from "jassub"
// oxlint-disable-next-line import/default -- Vite exports the built worker URL.
import workerUrl from "jassub/dist/worker/worker.js?worker&url"
import wasmUrl from "jassub/dist/wasm/jassub-worker.wasm?url&no-inline"
import wasmWorkerUrl from "jassub/dist/wasm/jassub-worker.js?url&no-inline"
import modernWasmUrl from "jassub/dist/wasm/jassub-worker-modern.wasm?url&no-inline"
import modernWasmWorkerUrl from "jassub/dist/wasm/jassub-worker-modern.js?url&no-inline"
import latin from "jassub/dist/default.woff2?url&no-inline"
import { cjk, devanagari, thai } from "@workspace/libreoffice/fonts"
import { decodeFile } from "@workspace/subtitles"

const fontScripts: [RegExp, string][] = [
  [
    /\p{Script=Han}|\p{Script=Hiragana}|\p{Script=Katakana}|\p{Script=Hangul}/u,
    cjk,
  ],
  [/\p{Script=Thai}/u, thai],
  [/\p{Script=Devanagari}/u, devanagari],
]

const absolute = (url: string) => new URL(url, location.href).href

export async function subtitleOptions(
  file: File,
  fontFiles: File[],
  encoding: string
) {
  const bytes = await file.arrayBuffer()
  let subContent: string
  try {
    subContent = decodeFile(bytes, encoding)
  } catch (error) {
    if (encoding !== "auto") throw error
    subContent = decodeFile(bytes, "windows-1252")
  }
  if (
    !/^\[Script Info\]\s*$/im.test(subContent) ||
    !/^\[Events\]\s*$/im.test(subContent)
  )
    throw new Error("Subtitle file has no ASS or SSA header")
  const fonts = await Promise.all(
    fontFiles.map(async (file) => new Uint8Array(await file.arrayBuffer()))
  )
  return {
    subContent,
    fonts: [
      ...fonts,
      ...fontScripts
        .filter(([pattern]) => pattern.test(subContent))
        .map(([, url]) => absolute(url)),
    ],
  }
}

export function createRenderer(
  video: HTMLVideoElement,
  options: Awaited<ReturnType<typeof subtitleOptions>>
) {
  const canvas = document.createElement("canvas")
  canvas.className = "JASSUB pointer-events-none absolute"
  video.insertAdjacentElement("afterend", canvas)
  try {
    return new JASSUB({
      canvas,
      ...options,
      fonts: [...options.fonts, absolute(latin)],
      workerUrl: absolute(workerUrl),
      wasmUrl: absolute(wasmUrl),
      wasmWorkerUrl: absolute(wasmWorkerUrl),
      modernWasmUrl: absolute(modernWasmUrl),
      modernWasmWorkerUrl: absolute(modernWasmWorkerUrl),
      availableFonts: {
        arial: absolute(latin),
        "liberation sans": absolute(latin),
      },
      queryFonts: false,
    })
  } catch (error) {
    canvas.remove()
    throw error
  }
}
