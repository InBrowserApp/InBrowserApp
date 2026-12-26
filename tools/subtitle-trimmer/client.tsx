import { useId, useMemo, useRef, useState } from "react"
import { clock, plainText, SubtitleError } from "@workspace/subtitles"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Captions, Download, RotateCcw } from "@workspace/ui/icons"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { defaults, readFile, trim } from "./trim"
import type english from "./messages/en.json"
export type Messages = typeof english
type Props = { lang: string; messages: Messages }
type Doc = ReturnType<typeof readFile>
type Source = {
  id: number
  name: string
  doc?: Doc
  error?: "invalid" | "encoding"
}
const bar = "flex flex-wrap items-center justify-between gap-2"
const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"

export default function SubtitleTrimmer({ lang, messages: m }: Props) {
  const [source, setSource] = useState<Source>()
  const latest = useRef(0)
  async function open(file: File) {
    const id = ++latest.current
    const name = file.name
    setSource({ id, name })
    try {
      const bytes = await file.arrayBuffer()
      if (latest.current === id) setSource({ id, name, doc: readFile(bytes) })
    } catch (error) {
      if (latest.current === id)
        setSource({
          id,
          name,
          error:
            error instanceof SubtitleError && error.code === "encodingError"
              ? "encoding"
              : "invalid",
        })
    }
  }
  return (
    <div
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={!!source || undefined}
    >
      <FileDropPicker
        name={source?.name ?? ""}
        compactName
        accept=".srt,.vtt,application/x-subrip,text/vtt"
        formats="SRT · WebVTT"
        labels={m}
        icon={Captions}
        onFile={open}
      />
      {source &&
        (source.doc ? (
          <Editor
            key={source.id}
            doc={source.doc}
            name={source.name}
            lang={lang}
            messages={m}
          />
        ) : source.error ? (
          <p role="alert" className="text-sm text-destructive">
            {m[source.error]}
          </p>
        ) : (
          <p role="status">{m.reading}</p>
        ))}
    </div>
  )
}

function Editor({
  doc,
  name,
  lang,
  messages: m,
}: Props & { doc: Doc; name: string }) {
  const id = useId()
  const [range, set] = useState(defaults)
  const result = useMemo(() => trim(doc, range, lang), [doc, range, lang])
  const format = doc.format === "vtt" ? "WebVTT" : "SRT"
  const cues = result.cues
  const preview =
    cues && cues.length > 4 ? [...cues.slice(0, 2), ...cues.slice(-2)] : cues
  return (
    <>
      <div className={panel}>
        <div className="grid gap-3 sm:grid-cols-2">
          {(["start", "end"] as const).map((k) => (
            <div
              key={k}
              className="grid min-w-0 gap-1.5 sm:row-span-2 sm:grid-rows-subgrid"
            >
              <label htmlFor={id + k} className="self-end text-sm font-medium">
                {m[k]}
              </label>
              <Input
                id={id + k}
                value={range[k]}
                dir="ltr"
                autoComplete="off"
                spellCheck={false}
                className="h-11 tabular-nums md:text-base"
                placeholder={k === "end" ? m.untilEnd : defaults.start}
                onFocus={(e) => e.currentTarget.select()}
                onChange={(e) => set({ ...range, [k]: e.target.value })}
                aria-invalid={result.field === k}
                aria-describedby={id + (result.field === k ? "error" : "hint")}
              />
            </div>
          ))}
        </div>
        <div className={bar}>
          <p className="text-sm text-muted-foreground" id={id + "hint"}>
            {m.hint}
          </p>
          <Button
            variant="outline"
            className={button}
            disabled={range.start === defaults.start && !range.end}
            onClick={() => set(defaults)}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        {result.error && (
          <p
            className="text-sm text-destructive"
            role="alert"
            id={id + "error"}
          >
            {m[result.error]}
          </p>
        )}
      </div>
      {cues && (
        <section className={panel}>
          <div className={bar}>
            <div>
              <h2 className="font-semibold">{m.preview}</h2>
              <p className="text-sm text-muted-foreground" role="status">
                {m.count} · {cues.length.toLocaleString(lang)}
              </p>
            </div>
            <Button
              className={button}
              onClick={() => {
                const suffix = "-clip." + doc.format
                const base = name.replace(/\.[^.]+$/, "") || "subtitles"
                downloadBlob(
                  new Blob([result.output], {
                    type:
                      doc.format === "vtt"
                        ? "text/vtt;charset=utf-8"
                        : "application/x-subrip;charset=utf-8",
                  }),
                  fitDownloadName(base, suffix.length) + suffix
                )
              }}
            >
              <Download />
              {m.download.replace("{format}", format)}
            </Button>
          </div>
          {result.clipped && <p className="text-sm">{m.clipped}</p>}
          <ol className="divide-y">
            {preview?.map(({ start, end, source }, index) => (
              <li key={index} className="grid min-w-0 gap-1.5 py-3 text-sm">
                <bdi
                  dir="ltr"
                  className="font-mono text-xs text-muted-foreground sm:text-sm"
                >
                  {clock(start)} → {clock(end)}
                </bdi>
                <p dir="auto" className="line-clamp-3 whitespace-pre-wrap">
                  {plainText(source.text)}
                </p>
              </li>
            ))}
          </ol>
          {cues.length > 4 && (
            <p className="text-sm text-muted-foreground">{m.edges}</p>
          )}
        </section>
      )}
    </>
  )
}
