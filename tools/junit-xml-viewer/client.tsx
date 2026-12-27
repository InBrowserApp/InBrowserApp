import { useRef, useState, useMemo } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Eraser } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { statuses, type Status, type Result, type Case } from "./core/report"
import { example } from "./example"
import type english from "./messages/en.json"
export type Messages = typeof english
type Props = { lang: string; messages: Messages }
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const pageSize = 25
const colors = {
  errorStatus: "text-destructive",
  failed: "text-orange-700 dark:text-orange-300",
  skipped: "text-muted-foreground",
  passed: "text-emerald-700 dark:text-emerald-400",
}
function Report({ cases, lang, messages: m }: Props & { cases: Case[] }) {
  const [filter, setFilter] = useState<Status | "all">("all")
  const [query, setQuery] = useState("")
  const [page, setPage] = useState(0)
  const format = new Intl.NumberFormat(lang).format
  const counts = useMemo(() => {
    const totals = {
      all: cases.length,
      passed: 0,
      failed: 0,
      skipped: 0,
      errorStatus: 0,
    }
    for (const c of cases) totals[c.status]++
    return totals
  }, [cases])
  const search = query.trim().toLowerCase()
  const matches = useMemo(() => {
    if (!search && filter === "all") return cases
    const suiteMatches = new Map<Case["suite"], boolean>()
    return cases.filter((c) => {
      if (filter !== "all" && filter !== c.status) return false
      if (
        !search ||
        c.name.toLowerCase().includes(search) ||
        c.className.toLowerCase().includes(search)
      )
        return true
      if (!suiteMatches.has(c.suite))
        suiteMatches.set(c.suite, c.suite.name.toLowerCase().includes(search))
      return suiteMatches.get(c.suite)
    })
  }, [cases, filter, search])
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
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {(["all", ...statuses] as const).map((k) => (
          <Button
            key={k}
            className={
              action +
              " max-sm:flex-wrap max-sm:gap-y-0 max-sm:px-1.5 max-sm:first:col-span-2"
            }
            variant={filter === k ? "default" : "outline"}
            aria-pressed={filter === k}
            onClick={() => {
              setFilter(k)
              setPage(0)
            }}
          >
            {m[k]} <span className="tabular-nums">{format(counts[k])}</span>
          </Button>
        ))}
      </div>
      <label className="grid gap-1.5 text-sm font-medium">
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
          {matches.slice(start, start + pageSize).map((c) => (
            <li key={c.id} className="grid min-w-0 gap-2 p-3 text-sm">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className={"font-medium " + colors[c.status]}>
                  {m[c.status]}
                </span>
                <bdi className="min-w-0 flex-1 basis-40 font-mono font-semibold">
                  {c.name}
                </bdi>
                {c.seconds && (
                  <bdi dir="ltr" className="text-muted-foreground tabular-nums">
                    {c.seconds} s
                  </bdi>
                )}
              </div>
              {(c.suite.name || c.className) && (
                <bdi className="text-muted-foreground">
                  {[c.suite.name, c.className].filter(Boolean).join(" · ")}
                </bdi>
              )}
              {c.details && (
                <details className="min-w-0 rounded-lg bg-muted/50 px-3">
                  <summary className="cursor-pointer rounded-md py-2.5 font-medium focus-visible:outline-2 focus-visible:outline-ring">
                    {m.details}
                  </summary>
                  <pre
                    dir="ltr"
                    className="max-h-72 overflow-auto text-start font-mono text-xs whitespace-pre-wrap"
                  >
                    {c.details}
                  </pre>
                  <ToolCopyButton
                    value={c.details}
                    copyLabel={m.copy}
                    copiedLabel={m.copied}
                    failedLabel={m.copyFailed}
                    className={action + " my-2"}
                  />
                </details>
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
export default function JunitViewer({ lang, messages: m }: Props) {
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
        accept=".xml,application/xml,text/xml"
        formats="JUnit XML · UTF-8 · 20 MiB"
        onFile={open}
        example={{
          label: m.example,
          onClick: () => open(new File([example], "TEST-example.xml")),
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
          {result && "cases" in result && (
            <Report cases={result.cases} messages={m} lang={lang} />
          )}
        </section>
      )}
    </div>
  )
}
