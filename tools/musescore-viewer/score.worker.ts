// SPDX-License-Identifier: GPL-3.0-only
import engineUrl from "@kreijstal/webmscore-wasm/webmscore.mjs?url&no-inline"
import wasmUrl from "@kreijstal/webmscore-wasm/webmscore.lib.wasm?gzip-url"
import dataUrl from "@kreijstal/webmscore-wasm/webmscore.lib.data?url&no-inline"
import { cjk, devanagari, thai } from "@workspace/libreoffice/fonts"
import { decodeHTMLStrict } from "entities/decode"
import { unzipSync } from "fflate"
import type { Part, Reply, Request, ScorePage } from "./types"

type Score = {
  metadata(): Promise<{
    parts: { name?: string; instrumentName?: string; instrumentId?: string }[]
    excerpts: Part[]
  }>
  generateExcerpts(): Promise<void>
  setExcerptId(part: number): Promise<void>
  npages(): Promise<number>
  saveSvg(page: number): Promise<string>
}

type Engine = {
  load(
    format: "mscz" | "mscx",
    data: Uint8Array,
    fonts: Uint8Array[]
  ): Promise<Score>
}

declare global {
  var webMscoreAssets: Record<string, string>
}

const decoder = new TextDecoder()
let score: Score | undefined
let selectedPart = -1
let selectedPages = 0
let pending: Extract<Request, { type: "page" }> | undefined
let rendering = false

function absolute(url: string) {
  return new URL(url, self.location.href).href
}

async function asset(url: string) {
  const response = await fetch(absolute(url))
  if (!response.ok) throw new Error("Score asset unavailable")
  return response
}

async function scriptFonts(bytes: Uint8Array, format: "mscz" | "mscx") {
  const documents =
    format === "mscx"
      ? [bytes]
      : Object.values(
          unzipSync(bytes, { filter: ({ name }) => /\.mscx$/i.test(name) })
        )
  const text = documents.map((document) => decoder.decode(document)).join("\n")
  const fonts: [RegExp, string][] = [
    [
      /\p{Script=Han}|\p{Script=Hiragana}|\p{Script=Katakana}|\p{Script=Hangul}/u,
      cjk,
    ],
    [/\p{Script=Thai}/u, thai],
    [/\p{Script=Devanagari}/u, devanagari],
  ]
  return Promise.all(
    fonts
      .filter(([pattern]) => pattern.test(text))
      .map(async ([, url]) => {
        const response = await asset(url)
        return new Uint8Array(await response.arrayBuffer())
      })
  )
}

async function loadScore(file: File) {
  const format = file.name.toLowerCase().endsWith(".mscz") ? "mscz" : "mscx"
  const bytes = new Uint8Array(await file.arrayBuffer())
  const [wasm, data, fonts] = await Promise.all([
    asset(wasmUrl),
    asset(dataUrl),
    scriptFonts(bytes, format),
  ])
  const unpacked = wasm.body!.pipeThrough(new DecompressionStream("gzip"))
  const [binary, archive] = await Promise.all([
    new Response(unpacked, {
      headers: { "Content-Type": "application/wasm" },
    }).blob(),
    data.blob(),
  ])
  const wasmObjectUrl = URL.createObjectURL(binary)
  const dataObjectUrl = URL.createObjectURL(archive)
  try {
    globalThis.webMscoreAssets = {
      "webmscore.lib.wasm": wasmObjectUrl,
      "webmscore.lib.data": dataObjectUrl,
    }
    const { default: engine }: { default: Engine } = await import(
      /* @vite-ignore */ absolute(engineUrl)
    )
    score = await engine.load(format, bytes, fonts)
  } finally {
    URL.revokeObjectURL(wasmObjectUrl)
    URL.revokeObjectURL(dataObjectUrl)
  }
  const metadata = await score.metadata()
  const instruments = metadata.parts
    .map(({ name, instrumentName, instrumentId }) => {
      const staffName = decodeHTMLStrict(
        (name || "").replace(/<[^>]*>/g, "")
      ).trim()
      return staffName || instrumentName || instrumentId || ""
    })
    .filter(Boolean)
  let parts = metadata.excerpts ?? []
  if (!parts.length && metadata.parts.length > 1) {
    try {
      await score.generateExcerpts()
      parts = (await score.metadata()).excerpts ?? []
    } catch {
      // The full score and the instrument list are still available.
    }
  }
  selectedPages = await score.npages()
  if (selectedPages < 1) throw new Error("Score has no pages")
  const preview: ScorePage = {
    pages: selectedPages,
    svg: await score.saveSvg(0),
  }
  self.postMessage({
    type: "opened",
    info: { instruments, parts },
    preview,
  } satisfies Reply)
}

async function renderPending() {
  if (rendering || !score) return
  rendering = true
  while (pending) {
    const { id, part, page } = pending
    pending = undefined
    let preview: Extract<Reply, { type: "page" }>["preview"]
    try {
      if (part !== selectedPart) {
        await score.setExcerptId(part)
        selectedPart = part
        selectedPages = await score.npages()
      }
      preview =
        selectedPages < 1
          ? "partUnavailable"
          : { pages: selectedPages, svg: await score.saveSvg(page) }
    } catch {
      preview = part >= 0 ? "partUnavailable" : "pageError"
    }
    if (!pending)
      self.postMessage({ type: "page", id, preview } satisfies Reply)
  }
  rendering = false
}

self.onmessage = ({ data }: MessageEvent<Request>) => {
  if (data.type === "open") {
    void loadScore(data.file).catch(() =>
      self.postMessage({ type: "invalid" } satisfies Reply)
    )
  } else {
    pending = data
    void renderPending()
  }
}
