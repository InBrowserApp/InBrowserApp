import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, ImageIcon } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readImage } from "./core/image"
import { renderArt } from "./core/art"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function ImageToAsciiArt({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const job = useRef(0)
  const [source, setSource] = useState<{
    canvas: HTMLCanvasElement
    name: string
  } | null>(null)
  const [status, setStatus] = useState<"idle" | "loading" | "failed">("idle")
  const [columns, setColumns] = useState(80)
  const [dark, setDark] = useState(false)
  useEffect(
    () => () => {
      job.current++
    },
    []
  )
  async function open(file?: File) {
    const id = ++job.current
    setSource(null)
    setStatus("loading")
    try {
      const canvas = await readImage(file)
      if (job.current !== id) return
      setSource({ canvas, name: file?.name ?? m.sampleName })
      setStatus("idle")
    } catch {
      if (job.current === id) setStatus("failed")
    }
  }
  const art = source && renderArt(source.canvas, columns, dark)
  const format = new Intl.NumberFormat(lang)
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <FileDropPicker
        name={source?.name ?? ""}
        compactName
        labels={m}
        icon={ImageIcon}
        accept="image/png,image/jpeg,image/webp"
        formats="PNG · JPEG · WebP"
        onFile={open}
        example={{ label: m.example, onClick: () => open() }}
      />
      {status === "loading" && (
        <p role="status" className="text-sm">
          {m.loading}
        </p>
      )}
      {status === "failed" && (
        <p role="alert" className="text-sm text-destructive">
          {m.failed}
        </p>
      )}
      {source && (
        <>
          <div className="grid min-w-0 items-center gap-3 rounded-xl border bg-card p-4 sm:grid-cols-[1fr_1fr] sm:gap-6">
            <label className="grid min-w-0 gap-1 text-sm font-medium">
              <span className="flex flex-wrap justify-between gap-2">
                {m.width}
                <span className="tabular-nums">{format.format(columns)}</span>
              </span>
              <input
                type="range"
                min={20}
                max={160}
                value={columns}
                aria-label={m.width}
                onChange={(e) => setColumns(e.currentTarget.valueAsNumber)}
                className="h-9 w-full min-w-0 cursor-pointer accent-primary"
              />
            </label>
            <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={dark}
                onChange={(e) => setDark(e.currentTarget.checked)}
                className="size-4 shrink-0 accent-primary"
              />
              {m.dark}
            </label>
          </div>
          {art ? (
            <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-medium">{m.preview}</span>
                  <span className="text-sm text-muted-foreground">
                    {m.rows} {format.format(art.rows)}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <ToolCopyButton
                    key={art.text}
                    value={art.text}
                    copyLabel={m.copy}
                    copiedLabel={m.copied}
                    failedLabel={m.copyFailed}
                    className="h-auto min-h-10 max-w-full whitespace-normal"
                  />
                  <Button
                    type="button"
                    className="h-auto min-h-10 max-w-full whitespace-normal"
                    onClick={() =>
                      downloadBlob(
                        new Blob([art.text], {
                          type: "text/plain;charset=utf-8",
                        }),
                        "ascii-art.txt"
                      )
                    }
                  >
                    <Download />
                    {m.download}
                  </Button>
                </div>
              </div>
              <div
                className={
                  "@container grid max-h-[65vh] min-w-0 justify-items-center overflow-auto rounded-lg border p-2 " +
                  (dark ? "bg-black text-white" : "bg-white text-black")
                }
              >
                <pre
                  dir="ltr"
                  role="img"
                  aria-label={m.preview}
                  className="w-max font-mono leading-[1.2] whitespace-pre"
                  style={{
                    fontSize: `min(16px, ${160 / columns}cqw)`,
                    fontVariantLigatures: "none",
                  }}
                >
                  {art.text}
                </pre>
              </div>
              <p className="text-sm text-muted-foreground">{m.hint}</p>
            </div>
          ) : (
            <p role="alert" className="text-sm text-destructive">
              {m.tall}
            </p>
          )}
        </>
      )}
    </div>
  )
}
