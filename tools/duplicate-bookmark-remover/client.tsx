import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Input, Result } from "./core/bookmarks"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function BookmarkRemover({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState<Input>()
  const [result, setResult] = useState<Result>()
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<Input, Result>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function check(next: Input) {
    setInput(next)
    setResult(undefined)
    run(next, setResult, () => setResult({ error: "error" }))
  }
  function open(file: File) {
    check({ file, scope: "folder", keep: "first" })
  }
  function sample() {
    button.current?.focus()
    open(
      new File(
        [
          `<!DOCTYPE NETSCAPE-Bookmark-file-1>
<DL><p>
<DT><H3>${m.reading}</H3>
<DL><p>
<DT><A HREF="https://example.org/guide">${m.guide}</A>
<DT><A HREF="https://example.org/guide#faq">FAQ</A>
<DT><A HREF="https://example.org/guide">${m.copy}</A>
</DL><p>
<DT><H3>${m.work}</H3>
<DL><p><DT><A HREF="https://example.org/guide">${m.guide}</A></DL><p>
</DL><p>`,
        ],
        "bookmarks.html"
      )
    )
  }
  const data = result && "preview" in result ? result : null
  const num = new Intl.NumberFormat(lang).format
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={input?.file.name ?? ""}
        labels={m}
        buttonRef={button}
        accept=".html,.htm,text/html"
        formats="HTML · UTF-8 · 20 MiB"
        onFile={open}
        example={{ label: m.example, onClick: sample }}
      />
      {input && (
        <section className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5">
          <div className="grid items-end gap-3 sm:grid-cols-2">
            {(["scope", "keep"] as const).map((k) => (
              <label key={k} className="grid min-w-0 gap-2 text-sm font-medium">
                {m[k]}
                <select
                  className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
                  value={input[k]}
                  onChange={(e) => check({ ...input, [k]: e.target.value })}
                >
                  {(k === "scope"
                    ? (["folder", "all"] as const)
                    : (["first", "last"] as const)
                  ).map((v) => (
                    <option key={v} value={v}>
                      {m[v]}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          {data ? (
            <dl
              role="status"
              className="grid grid-cols-2 gap-3 rounded-lg bg-muted/50 p-3 md:grid-cols-4"
            >
              {(
                [
                  ["total", data.total],
                  ["removed", data.total - data.remaining],
                  ["remaining", data.remaining],
                  ["skipped", data.skipped],
                ] as const
              ).map(([k, n]) => (
                <div key={k} className="flex flex-col justify-between gap-1">
                  <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                  <dd className="text-xl font-semibold tabular-nums">
                    {num(n)}
                  </dd>
                </div>
              ))}
            </dl>
          ) : result && "error" in result ? (
            <p role="alert" className="text-destructive">
              {m[result.error]}
            </p>
          ) : (
            <p role="status">{m.busy}</p>
          )}
          {data && <p className="text-sm text-muted-foreground">{m.note}</p>}
          <div className="flex flex-wrap gap-2">
            {data && (
              <Button
                className={action}
                onClick={() =>
                  downloadBlob(data.file, "bookmarks-cleaned.html")
                }
              >
                <Download />
                {m.download}
              </Button>
            )}
            <Button
              variant="ghost"
              className={action}
              onClick={() => {
                cancel()
                setInput(undefined)
                setResult(undefined)
                button.current?.focus()
              }}
            >
              <Eraser />
              {m.clear}
            </Button>
          </div>
          {data &&
            (!data.preview.length ? (
              <p>{m.none}</p>
            ) : (
              <>
                {data.total - data.remaining > 50 && (
                  <p className="text-sm text-muted-foreground">{m.limit}</p>
                )}
                <ul className="divide-y">
                  {data.preview.map(({ url, kept, removed }, i) => (
                    <li key={i} className="grid min-w-0 gap-3 py-4">
                      <bdi
                        dir="ltr"
                        className="line-clamp-3 text-start font-mono text-sm"
                      >
                        {url}
                      </bdi>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {(
                          [
                            [m.retained, kept],
                            [m.omitted, removed],
                          ] as const
                        ).map(([label, entry]) => (
                          <div
                            key={label}
                            className="grid min-w-0 content-start gap-1"
                          >
                            <span className="text-xs font-medium text-muted-foreground">
                              {label}
                            </span>
                            <bdi className="line-clamp-2 font-medium">
                              {entry.title || "—"}
                            </bdi>
                            <bdi className="line-clamp-2 text-sm text-muted-foreground">
                              {entry.path || m.root}
                            </bdi>
                          </div>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            ))}
        </section>
      )}
    </div>
  )
}
