import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { ArrowDown, ArrowUp, Download, X } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { tiff } from "./core/tiff"
import type { Prepared, Request, Reply } from "./worker"
import type english from "./messages/en.json"

export type Messages = typeof english
type Entry = Prepared & { id: number; bytes: number }

function Thumbnail({ blob }: { blob: Blob }) {
  const src = useObjectUrl(blob)
  return (
    <img
      src={src ?? undefined}
      alt=""
      className="size-16 shrink-0 rounded border bg-muted object-contain sm:size-20"
    />
  )
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const picker = useRef<HTMLFieldSetElement>(null)
  const next = useRef(0)
  const [pages, setPages] = useState<Entry[]>([])
  const [dpi, setDpi] = useState(300)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const { run, cancel } = useWorkerTask<Request, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function focusPicker() {
    requestAnimationFrame(() =>
      picker.current?.querySelector("button")?.focus()
    )
  }
  function stop() {
    cancel()
    focusPicker()
    setBusy(false)
  }
  function add(files: File[]) {
    if (busy) return
    const bytes =
      pages.reduce((sum, p) => sum + p.bytes, 0) +
      files.reduce((sum, file) => sum + file.size, 0)
    if (pages.length + files.length > 30 || bytes > 64 * 1024 ** 2) {
      setError(m.limit)
      return
    }
    const pixels = pages.reduce((sum, p) => sum + p.width * p.height, 0)
    setBusy(true)
    setError("")
    function finish(reply: Reply) {
      setBusy(false)
      if (typeof reply === "string") setError(m[reply])
      else if ("invalid" in reply)
        setError(
          m.invalid.replace("{name}", () => "\u2068" + reply.invalid + "\u2069")
        )
      else
        setPages([
          ...pages,
          ...reply.map((page, i) => ({
            ...page,
            id: next.current++,
            bytes: files[i]?.size ?? 0,
          })),
        ])
    }
    run({ files, pixels }, finish, () => finish("failed"))
  }
  function clear() {
    setPages([])
    focusPicker()
    setError("")
  }
  function move(index: number, delta: number) {
    const list = pages.slice()
    list.splice(index, 1)
    list.splice(index + delta, 0, pages[index]!)
    setPages(list)
  }
  return (
    <div
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={pages.length > 0 || busy || undefined}
    >
      <fieldset
        ref={picker}
        disabled={busy}
        className="min-w-0 disabled:opacity-60"
      >
        <FileDropPicker
          name={
            pages.length
              ? m.pages + " · " + pages.length.toLocaleString(lang)
              : ""
          }
          labels={m}
          accept="image/jpeg,image/png,image/webp"
          formats="JPG · PNG · WebP"
          example={{ label: m.example, onClick: () => add([]) }}
          onFiles={add}
        />
      </fieldset>
      <p className="text-center text-sm text-muted-foreground">{m.limits}</p>
      {busy && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <p role="status">{m.reading}</p>
          <Button variant="outline" onClick={stop}>
            {m.cancel}
          </Button>
        </div>
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {pages.length > 0 && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-medium">{m.pages}</h2>
              <Button variant="ghost" disabled={busy} onClick={clear}>
                {m.clear}
              </Button>
            </div>
            <ol className="divide-y rounded-lg border">
              {pages.map((page, i) => (
                <li
                  key={page.id}
                  className="flex items-center gap-2 p-2 sm:gap-4 sm:p-3"
                >
                  <Thumbnail blob={page.preview} />
                  <div className="min-w-0 flex-1 text-sm">
                    <div className="flex gap-1">
                      <bdi dir="ltr" className="shrink-0 font-medium">
                        {(i + 1).toLocaleString(lang)}.
                      </bdi>
                      <bdi className="min-w-0">{page.name}</bdi>
                    </div>
                    <p dir="ltr" className="mt-1 text-xs text-muted-foreground">
                      {page.width} × {page.height} px
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col sm:flex-row">
                    {[
                      { Icon: ArrowUp, delta: -1, label: m.up },
                      { Icon: ArrowDown, delta: 1, label: m.down },
                    ].map(({ Icon, delta, label }) => (
                      <Button
                        key={delta}
                        variant="ghost"
                        size="icon"
                        className="size-10"
                        aria-label={label.replace("{name}", () => page.name)}
                        disabled={busy || !pages[i + delta]}
                        onClick={(e) => {
                          if (!e.detail) {
                            const b = e.currentTarget
                            requestAnimationFrame(() => {
                              const target = !b.disabled
                                ? b
                                : delta < 0
                                  ? b.nextElementSibling
                                  : b.previousElementSibling
                              if (target instanceof HTMLButtonElement)
                                target.focus()
                            })
                          }
                          move(i, delta)
                        }}
                      >
                        <Icon aria-hidden="true" />
                      </Button>
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-10 shrink-0"
                    aria-label={m.remove.replace("{name}", () => page.name)}
                    disabled={busy}
                    data-remove
                    onClick={(event) => {
                      if (pages.length === 1) return clear()
                      const row = event.currentTarget.closest("li")!
                      const neighbor =
                        row.nextElementSibling ?? row.previousElementSibling
                      neighbor
                        ?.querySelector<HTMLButtonElement>("[data-remove]")
                        ?.focus()
                      setPages(pages.filter((p) => p !== page))
                      setError("")
                    }}
                  >
                    <X aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex flex-wrap items-center gap-2 text-sm">
                {m.dpi}
                <select
                  className="h-11 rounded-md border border-input bg-background px-3"
                  value={dpi}
                  onChange={(e) => setDpi(Number(e.target.value))}
                >
                  {[72, 96, 150, 200, 300, 600].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
              <Button
                className="h-auto min-h-11 w-full whitespace-normal sm:w-auto"
                disabled={busy}
                onClick={() => downloadBlob(tiff(pages, dpi), "images.tiff")}
              >
                <Download aria-hidden="true" />
                {m.download}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
