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

export default function TikTokStats({ messages: m, lang }: Props) {
  const openButton = useRef<HTMLButtonElement>(null)
  const [source, setSource] = useState<{ name: string; sample: boolean }>()
  const [result, setResult] = useState<Result | "loading">()
  const { run, cancel } = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function open(file: File, sample = false) {
    setSource({ name: file.name, sample })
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
        setSource(undefined)
        setResult(undefined)
      }}
    >
      {m.clear}
    </Button>
  )
  return (
    <div className="grid grid-cols-1 gap-4">
      <FileDropPicker
        name={source?.name ?? ""}
        compactName
        buttonRef={openButton}
        accept=".json,application/json"
        labels={{ ...m, privacy: source ? undefined : m.hint }}
        formats="JSON · UTF-8 · 64 MiB"
        onFile={open}
        example={{
          label: m.example,
          onClick: () => {
            openButton.current?.focus()
            open(new File([example()], "example.json"), true)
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
        <Report sample={source!.sample} data={result} lang={lang} messages={m}>
          {clear}
        </Report>
      )}
    </div>
  )
}

function Report({
  sample,
  children,
  data,
  lang,
  messages: m,
}: Props & {
  sample: boolean
  children: React.ReactNode
  data: Exclude<Result, string>
}) {
  const { format } = new Intl.NumberFormat(lang)
  const metrics = ["total", "distinct", "repeats"] as const
  const notes = (["skipped", "missing"] as const).filter((k) => data[k])
  const lists = (["videos", "days"] as const).filter((k) => data[k].length)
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
                    {k === "videos" && !sample ? (
                      <a
                        className="underline underline-offset-4"
                        target="_blank"
                        rel="noopener noreferrer"
                        href={`https://www.tiktok.com/share/video/${label}/`}
                      >
                        <bdi>{label}</bdi>
                      </a>
                    ) : (
                      <bdi>{label}</bdi>
                    )}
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

function example() {
  const VideoList = [1, 2, 1, 3, 4, 1, 2, 3, 1, 2, 1, 5].map((id, i) => ({
    Link: "https://www.tiktokv.com/share/video/700000000000000000" + id + "/",
    Date: "2025-06-0" + (1 + Math.floor(i / 5)) + " 14:" + (10 + i) + ":00",
  }))
  return JSON.stringify({ "Your Activity": { "Watch History": { VideoList } } })
}
