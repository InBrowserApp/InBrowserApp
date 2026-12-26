import { useId, useMemo, useState } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Sparkles, Eraser, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, limit, parsePlaylist, type Options } from "./core/playlist"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex flex-wrap items-center justify-between gap-2 [&_button]:min-h-10 [&_button]:h-auto [&_button]:max-w-full [&_button]:whitespace-normal"
const defaults: Options = { from: "", to: "", slash: "/" }
const example = { ...defaults, from: "D:\\Audio", to: "/mnt/audio" }
const sample = [
  "#EXTM3U",
  "#EXTINF:90,Rain",
  "D:\\Audio\\Field\\Rain.flac",
  "#EXTINF:60,Wind",
  "D:\\Audio\\Field\\Wind.wav",
  "https://example.org/radio",
].join("\n")
async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}

export default function M3uPathConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [options, setOptions] = useState(defaults)
  const [source, setSource] = useState("")
  const [status, setStatus] = useState<
    "reading" | ReturnType<typeof parsePlaylist>["error"]
  >()
  const task = useTextFileImport(decode)
  const output = useMemo(
    () => (status ? null : convert(source, options)),
    [source, options, status]
  )
  const text = output?.text ?? ""
  const clear = !!(source || status)
  const previewLimit = 12000
  const excerpt = source.length > 50000
  function edit(text: string) {
    task.cancel()
    setSource(text)
    setStatus(undefined)
  }
  function open(file: File) {
    if (file.size > limit) {
      task.cancel()
      setStatus("large")
      return
    }
    setStatus("reading")
    void task.read(
      file,
      (next) => {
        const { error } = parsePlaylist(next)
        if (error) setStatus(error)
        else edit(next)
      },
      () => setStatus("failed")
    )
  }
  function download() {
    downloadBlob(
      new Blob([text], { type: "application/vnd.apple.mpegurl;charset=utf-8" }),
      "playlist.m3u8"
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className={actions}>
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <div className="flex flex-wrap gap-2">
            <ToolOpenTextFile
              label={m.open}
              onFile={open}
              accept=".m3u,.m3u8,.txt,audio/x-mpegurl,application/vnd.apple.mpegurl,text/plain"
              size="sm"
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setOptions(clear ? defaults : example)
                edit(clear ? "" : sample)
                document.getElementById(id)?.focus()
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        {status && (
          <p
            className={
              status === "reading" ? "text-sm" : "text-sm text-destructive"
            }
            role="status"
          >
            {m[status]}
          </p>
        )}
        {source && status && status !== "reading" && (
          <Button
            variant="outline"
            size="sm"
            className="h-auto min-h-10 justify-self-start whitespace-normal"
            onClick={() => {
              setStatus(undefined)
              document.getElementById(id)?.focus()
            }}
          >
            {m.back}
          </Button>
        )}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <Textarea
          id={id}
          className="field-sizing-fixed h-52 font-mono"
          placeholder={sample}
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="none"
          dir="ltr"
          readOnly={excerpt}
          value={excerpt ? source.slice(0, previewLimit) : source}
          onChange={(e) => edit(e.target.value)}
          aria-describedby={id + "hint"}
        />
        {excerpt && (
          <p className="text-sm text-muted-foreground">{m.inputExcerpt}</p>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          {(["from", "to"] as const).map((k) => (
            <div
              key={k}
              className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5"
            >
              <label className="self-end text-sm font-medium" htmlFor={id + k}>
                {m[k]}
              </label>
              <Input
                id={id + k}
                dir="ltr"
                autoComplete="off"
                spellCheck={false}
                autoCapitalize="none"
                value={options[k]}
                placeholder={example[k]}
                className="h-11 min-w-0 font-mono md:text-sm"
                aria-describedby={id + "folderHint"}
                onChange={(e) =>
                  setOptions({ ...options, [k]: e.target.value })
                }
              />
            </div>
          ))}
        </div>
        <p id={id + "folderHint"} className="text-sm text-muted-foreground">
          {m.folderHint}
        </p>
        <div className="grid gap-1.5">
          <label className="text-sm font-medium" htmlFor={id + "slash"}>
            {m.separator}
          </label>
          <select
            dir="ltr"
            className="h-11 w-full min-w-0 rounded-md border bg-background px-2 text-sm dark:scheme-dark"
            id={id + "slash"}
            value={options.slash}
            onChange={(e) =>
              setOptions({
                ...options,
                slash: e.target.value as Options["slash"],
              })
            }
          >
            <option value="/">/ · {m.forward}</option>
            <option value={"\\"}>
              {"\\"} · {m.backward}
            </option>
          </select>
        </div>
        {output?.error && (
          <p role="status" className="text-sm text-destructive">
            {m[output.error]}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.privacy}</p>
      </section>
      <section className={panel}>
        <div className={actions}>
          <label htmlFor={id + "out"} className="font-medium">
            {m.preview}
          </label>
          <div className="flex flex-wrap gap-2">
            <ToolCopyButton
              key={text}
              value={text}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
            />
            <Button size="sm" onClick={download} disabled={!text}>
              <Download />
              {m.download}
            </Button>
          </div>
        </div>
        {output?.paths && (
          <div role="status" className="grid gap-2">
            <dl className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
              {(["paths", "changed"] as const).map((k) => (
                <div key={k} className="flex gap-2">
                  <dt>{m[k]}</dt>
                  <dd className="font-medium">
                    {output[k].toLocaleString(lang)}
                  </dd>
                </div>
              ))}
            </dl>
            {!output.changed && (
              <p className="text-sm text-muted-foreground">{m.unchanged}</p>
            )}
          </div>
        )}
        <Textarea
          className="field-sizing-fixed h-72 font-mono lg:h-96"
          readOnly
          spellCheck={false}
          id={id + "out"}
          placeholder={m.empty}
          value={text.slice(0, previewLimit)}
          dir="ltr"
        />
        {text.length > previewLimit && (
          <p className="text-sm text-muted-foreground">{m.excerpt}</p>
        )}
      </section>
    </div>
  )
}
