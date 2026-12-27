import { Textarea } from "@workspace/ui/components/ui/textarea"
import { useRef, useState, useMemo } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Eraser } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { type Result, type Report } from "./core/report"
import { example } from "./example"
import type english from "./messages/en.json"
export type Messages = typeof english
type Props = { lang: string; messages: Messages }
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const pageSize = 25
function CoverageList({
  report,
  lang,
  messages: m,
}: Props & { report: Report }) {
  const [filter, setFilter] = useState<"all" | "gaps">("all")
  const [query, setQuery] = useState("")
  const [page, setPage] = useState(0)
  const format = new Intl.NumberFormat(lang).format
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  }).format
  function rate({ covered, total }: Pick<Report, "total" | "covered">) {
    const value = percent(covered / total)
    if (covered < total && value === percent(1)) return "<" + value
    if (covered > 0 && value === percent(0)) return ">" + value
    return value
  }
  const search = query.trim().toLowerCase()
  const matches = useMemo(() => {
    if (!search && filter === "all") return report.files
    return report.files.filter(
      (file) =>
        (filter === "all" || file.missed) &&
        (!search || file.path.toLowerCase().includes(search))
    )
  }, [report, search, filter])
  const list = useRef<HTMLUListElement>(null)
  function goToPage(next: number) {
    setPage(next)
    list.current!.focus({ preventScroll: true })
    list.current!.scrollIntoView({ block: "start" })
  }
  const start = page * pageSize
  const pages = Math.ceil(matches.length / pageSize)
  return (
    <>
      <dl className="grid grid-cols-2 gap-3 rounded-lg bg-muted/60 p-4 sm:grid-cols-3">
        {(
          [
            ["overall", rate(report)],
            ["lines", format(report.covered) + " / " + format(report.total)],
            ["files", format(report.files.length)],
          ] as const
        ).map(([key, text]) => (
          <div
            key={key}
            className="grid content-start gap-1 max-sm:first:col-span-2"
          >
            <dt className="text-sm text-muted-foreground">{m[key]}</dt>
            <dd className="text-xl font-semibold tabular-nums">
              <bdi dir="ltr">{text}</bdi>
            </dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-end gap-2">
        {(["all", "gaps"] as const).map((key) => (
          <Button
            key={key}
            className={action}
            variant={filter === key ? "default" : "outline"}
            aria-pressed={filter === key}
            onClick={() => {
              setFilter(key)
              setPage(0)
            }}
          >
            {m[key]}
          </Button>
        ))}
        <label className="grid min-w-0 flex-1 basis-64 gap-1.5 text-sm font-medium">
          <span className="sm:sr-only">{m.search}</span>
          <Input
            type="search"
            value={query}
            className="h-11 font-normal max-sm:placeholder:text-transparent md:text-base"
            placeholder={m.search}
            onChange={(e) => {
              setQuery(e.target.value)
              setPage(0)
            }}
          />
        </label>
      </div>
      {matches.length === 0 ? (
        <p className="text-sm text-muted-foreground" role="status">
          {m.none}
        </p>
      ) : (
        <ul
          ref={list}
          tabIndex={-1}
          className="scroll-mt-20 divide-y rounded-xl border focus-visible:outline-ring"
        >
          {matches.slice(start, start + pageSize).map((file) => (
            <li
              key={file.path}
              className="grid min-w-0 grid-cols-1 gap-2 p-3 text-sm"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <bdi dir="ltr" className="min-w-0 font-mono font-semibold">
                  {file.path}
                </bdi>
                <bdi dir="ltr" className="font-medium tabular-nums">
                  {format(file.covered)} / {format(file.total)} · {rate(file)}
                </bdi>
              </div>
              <div
                aria-hidden="true"
                dir="ltr"
                className="h-1.5 overflow-hidden rounded-full bg-muted"
              >
                <div
                  className="h-full bg-emerald-600 dark:bg-emerald-400"
                  style={{ width: (file.covered / file.total) * 100 + "%" }}
                />
              </div>
              {file.missed && (
                <div className="grid grid-cols-1 items-center gap-x-3 gap-y-2 sm:grid-cols-[minmax(0,1fr)_auto]">
                  <div className="grid min-w-0 gap-1">
                    <span className="text-muted-foreground">{m.missed}</span>
                    {file.missed.length > 240 ? (
                      <Textarea
                        readOnly
                        dir="ltr"
                        aria-label={m.missed + " · " + file.path}
                        className="field-sizing-fixed h-28 font-mono"
                        value={file.missed}
                      />
                    ) : (
                      <bdi dir="ltr" className="justify-self-start font-mono">
                        {file.missed}
                      </bdi>
                    )}
                  </div>
                  <ToolCopyButton
                    className={action}
                    value={file.missed}
                    ariaLabel={m.copy + " · " + file.path}
                    copyLabel={m.copy}
                    copiedLabel={m.copied}
                    failedLabel={m.copyFailed}
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {pages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            className={action}
            variant="outline"
            disabled={!page}
            onClick={() => goToPage(page - 1)}
          >
            {m.previous}
          </Button>
          <bdi dir="ltr" role="status">
            {format(page + 1)} / {format(pages)}
          </bdi>
          <Button
            className={action}
            variant="outline"
            disabled={page + 1 === pages}
            onClick={() => goToPage(page + 1)}
          >
            {m.next}
          </Button>
        </div>
      )}
    </>
  )
}
export default function LcovViewer({ lang, messages: m }: Props) {
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result>()
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./report.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function open(file: File) {
    setName(file.name)
    setResult(undefined)
    run(file, setResult, () => setResult({ error: "error" }))
  }
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={name}
        labels={m}
        buttonRef={button}
        accept=".info,.lcov,.txt,text/plain"
        formats="LCOV · UTF-8 · 20 MiB"
        onFile={open}
        example={{
          label: m.example,
          onClick: () => open(new File([example], "example.lcov")),
        }}
      />
      {name && (
        <section className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {result && "error" in result ? (
              <p
                role="alert"
                className="min-w-0 flex-1 basis-48 text-destructive"
              >
                {m[result.error]}
              </p>
            ) : (
              <p
                role="status"
                className="min-w-0 flex-1 basis-48 text-sm text-muted-foreground"
              >
                {result ? m.note : m.busy}
              </p>
            )}
            <Button
              variant="ghost"
              className={action}
              onClick={() => {
                cancel()
                setName("")
                setResult(undefined)
                button.current?.focus()
              }}
            >
              <Eraser />
              {m.clear}
            </Button>
          </div>
          {result && "files" in result && (
            <CoverageList report={result} messages={m} lang={lang} />
          )}
        </section>
      )}
    </div>
  )
}
