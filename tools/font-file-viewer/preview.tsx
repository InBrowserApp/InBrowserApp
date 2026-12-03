import { useEffect, useId, useState } from "react"
import type { ReactNode } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { GlyphGrid } from "./glyph-grid"
import { Specimen } from "./specimen"
import type { FontDetails } from "./font"
import type { FontResponse } from "./font.worker"
import type { Messages } from "./types"

export default function Preview({
  file,
  lang,
  messages: m,
  loading,
  onReady,
}: {
  file: File
  lang: string
  messages: Messages
  loading: ReactNode
  onReady: (file: File) => void
}) {
  const family = `font-viewer-${useId().replace(/[^a-z0-9_-]/gi, "")}`
  const [font, setFont] = useState<FontDetails | null>()

  useEffect(() => {
    let worker: Worker | undefined
    let activeFace: FontFace | undefined
    let live = true

    async function open() {
      try {
        const workerResult = new Promise<FontDetails>((resolve, reject) => {
          const reader = new Worker(
            new URL("./font.worker.ts", import.meta.url),
            { type: "module" }
          )
          worker = reader
          reader.onmessage = ({ data }: MessageEvent<FontResponse>) => {
            if ("error" in data) reject(new Error("Could not read the font"))
            else resolve(data)
          }
          reader.onerror = reject
          reader.postMessage({ file, lang })
        })
        const faceResult = file
          .arrayBuffer()
          .then((bytes) => new FontFace(family, bytes).load())
        const [details, loaded] = await Promise.all([workerResult, faceResult])
        if (!live) return
        document.fonts.add(loaded)
        activeFace = loaded
        setFont(details)
        onReady(file)
      } catch {
        if (live) setFont(null)
      } finally {
        worker?.terminate()
      }
    }
    void open()
    return () => {
      live = false
      worker?.terminate()
      if (activeFace) document.fonts.delete(activeFace)
    }
  }, [family, file, lang, onReady])

  if (font === undefined) return loading
  if (font === null) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{m.invalid}</AlertDescription>
      </Alert>
    )
  }
  const number = new Intl.NumberFormat(lang)
  const details = [
    [m.family, font.family],
    [m.style, font.style],
    [m.fullName, font.fullName],
    [m.postScriptName, font.postScriptName],
    [m.version, font.version],
    [m.format, font.format],
    [m.glyphCount, number.format(font.glyphCount)],
    [m.mappedCharacters, number.format(font.points.length)],
  ]

  return (
    <Tabs
      defaultValue="preview"
      dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
      className="min-h-0 flex-1 gap-0"
    >
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b px-3 py-2">
        <TabsList>
          <TabsTrigger value="preview">{m.preview}</TabsTrigger>
          <TabsTrigger value="glyphs">{m.glyphs}</TabsTrigger>
          <TabsTrigger value="details">{m.details}</TabsTrigger>
        </TabsList>
        {font.family && (
          <bdi className="min-w-0 truncate text-sm font-medium">
            {font.family}
          </bdi>
        )}
      </div>
      <TabsContent
        value="preview"
        forceMount
        className="min-h-0 overflow-auto px-3 py-4 data-[state=inactive]:hidden sm:p-5"
      >
        <Specimen font={font} family={family} lang={lang} messages={m} />
      </TabsContent>
      <TabsContent
        value="glyphs"
        forceMount
        className="min-h-0 overflow-auto px-3 py-4 data-[state=inactive]:hidden sm:p-5"
      >
        <GlyphGrid
          points={font.points}
          family={family}
          lang={lang}
          messages={m}
        />
      </TabsContent>
      <TabsContent
        value="details"
        className="min-h-0 overflow-auto px-3 py-4 sm:p-5"
      >
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {details.map(
            ([label, value]) =>
              value && (
                <div
                  className="min-w-0 border-b border-border/75 pb-3"
                  key={label}
                >
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd dir="auto" className="mt-1 font-medium break-words">
                    {value}
                  </dd>
                </div>
              )
          )}
        </dl>
      </TabsContent>
    </Tabs>
  )
}
