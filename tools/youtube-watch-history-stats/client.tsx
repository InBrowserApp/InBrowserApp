import { useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Result } from "./core/stats"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
type Props = { messages: Messages; lang: string }

export default function YouTubeStats({ messages: m, lang }: Props) {
  const openButton = useRef<HTMLButtonElement>(null)
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result | "loading">()
  const { run, cancel } = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function open(file: File) {
    setName(file.name)
    setResult("loading")
    run(file, setResult, () => setResult("error"))
  }
  const clear = (
    <Button
      variant="ghost"
      className="h-auto min-h-10 max-w-full whitespace-normal"
      onClick={() => {
        cancel()
        openButton.current?.focus()
        setName("")
        setResult(undefined)
      }}
    >
      {m.clear}
    </Button>
  )
  return (
    <div className="grid grid-cols-1 gap-4">
      <FileDropPicker
        name={name}
        compactName
        buttonRef={openButton}
        accept=".json,.html,.htm,application/json,text/html"
        labels={{ ...m, privacy: name ? undefined : m.hint }}
        formats="HTML / JSON · UTF-8 · 64 MiB"
        onFile={open}
        example={{
          label: m.example,
          onClick: () => {
            openButton.current?.focus()
            open(new File([example(m)], "example.json"))
          },
        }}
      />
      {typeof result === "string" && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {result === "loading" ? (
            <p role="status">{m.loading}</p>
          ) : (
            <p role="alert" className="text-destructive">
              {m[result]}
            </p>
          )}
          {clear}
        </div>
      )}
      {typeof result === "object" && (
        <Report data={result} lang={lang} messages={m}>
          {clear}
        </Report>
      )}
    </div>
  )
}

function Report({
  children,
  data,
  lang,
  messages: m,
}: Props & { children: React.ReactNode; data: Exclude<Result, string> }) {
  const { format } = new Intl.NumberFormat(lang)
  const metrics = ["total", "distinct", "repeats"] as const
  const notes = (["skipped", "missing"] as const).filter((k) => data[k])
  const lists = (["channels", "videos"] as const).filter((k) => data[k].length)
  const summary = [...metrics, ...notes]
    .map((k) => m[k] + " " + format(data[k]))
    .join("\n")
  function copy() {
    return [
      summary,
      ...lists.map((k) =>
        [
          m[k],
          ...data[k].map(
            ({ label, count }) =>
              format(count) + " — " + label.replace(/\s+/g, " ")
          ),
        ].join("\n")
      ),
    ].join("\n\n")
  }
  return (
    <>
      <section className={panel}>
        <dl aria-live="polite" className="grid gap-4 sm:grid-cols-3">
          {metrics.map((k) => (
            <div
              key={k}
              className="flex items-center justify-between gap-2 sm:block"
            >
              <dt className="text-sm text-muted-foreground">{m[k]}</dt>
              <dd className="text-xl font-semibold tabular-nums sm:text-2xl">
                {format(data[k])}
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-muted-foreground">
            <p>{m.counts}</p>
            {notes.map((k) => (
              <p key={k}>
                {m[k]} · {format(data[k])}
              </p>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <ToolCopyButton
              value={copy}
              size="default"
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
            {children}
          </div>
        </div>
      </section>
      <div
        className={
          "grid grid-cols-1 gap-4" +
          (lists.length === 2 ? " md:grid-cols-2" : "")
        }
      >
        {lists.map((k) => (
          <section key={k} className={panel}>
            <h2 className="font-medium">{m[k]}</h2>
            <ol className="grid gap-4 text-sm">
              {data[k].map(({ label, count }, i) => (
                <li key={i}>
                  <div className="flex justify-between gap-3">
                    <bdi>{label}</bdi>
                    <span className="shrink-0 font-medium tabular-nums">
                      {format(count)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: (100 * count) / data[k][0]!.count + "%" }}
                    />
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </>
  )
}

function example(m: Messages) {
  const videos = [
    [m.kyoto, "City Walks"],
    [m.bread, "Kitchen Notes"],
    [m.lisbon, "City Walks"],
    [m.tides, "Ocean Lab"],
    [m.pasta, "Kitchen Notes"],
  ] as const
  return JSON.stringify(
    [0, 1, 2, 3, 0, 2, 1, 4, 0, 3, 0, 2].map((i) => ({
      title: videos[i]![0],
      titleUrl: "https://www.youtube.com/watch?v=Example000" + i,
      subtitles: [{ name: videos[i]![1] }],
    }))
  )
}
