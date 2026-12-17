import { useMemo, useState, useEffect, useRef, useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { chartSvg, chartPng } from "@workspace/ui/lib/chart-export"
import { compare, letters, type List } from "./core/venn"
import { Diagram } from "./diagram"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = ["1\n2\n3\n4", "3\n4\n5\n6", "2\n4\n6\n8"].map((items) => ({
  name: "",
  items,
}))
export default function VennDiagramMaker({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [data, setData] = useState(example)
  const [third, setThird] = useState(true)
  const [selected, setSelected] = useState(7)
  const [status, setStatus] = useState<"saving" | "failed">()
  const svg = useRef<SVGSVGElement>(null)
  const first = useRef<HTMLTextAreaElement>(null)
  const id = useId()
  const lists = useMemo(() => (third ? data : data.slice(0, 2)), [data, third])
  const empty = lists.every((list) => !list.name && !list.items)
  const { regions, total, error } = useMemo(() => compare(lists), [lists])
  const counts = regions
    ?.slice(1)
    .map((region) => region.length.toLocaleString(lang, { useGrouping: false }))
  const labels = counts?.map((count, i) => {
    const mask = i + 1
    const sets = letters.filter((_, j) => mask & (1 << j)).join(" ∩ ")
    return (
      (mask === counts.length
        ? m.all
        : m.only.replace("{sets}", "\u2066" + sets + "\u2069")) +
      " · " +
      count
    )
  })
  const items = regions?.[selected]?.join("\n") ?? ""
  function change(index: number, patch: Partial<List>) {
    setData(data.map((list, i) => (index === i ? { ...list, ...patch } : list)))
  }
  async function save(png: boolean) {
    try {
      setStatus("saving")
      const source = chartSvg(svg.current!)
      downloadBlob(
        png ? await chartPng(source) : source,
        png ? "venn-diagram.png" : "venn-diagram.svg"
      )
      setStatus(undefined)
    } catch {
      setStatus("failed")
    }
  }
  return (
    <fieldset
      disabled={!ready || status === "saving"}
      onChange={() => setStatus(undefined)}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.sets}</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setData(
                data.map((list, i) => {
                  if (i >= lists.length) return list
                  return empty ? example[i]! : { name: "", items: "" }
                })
              )
              setSelected(third ? 7 : 3)
              setStatus(undefined)
              first.current!.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <label className="flex min-h-9 items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-5"
            checked={third}
            onChange={(e) => {
              setThird(e.target.checked)
              setSelected(e.target.checked ? 7 : 3)
            }}
          />
          {m.third}
        </label>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {lists.map(({ name, items }, i) => {
          const letter = letters[i]!
          const label = m.name.replace("{set}", letter)
          return (
            <div key={letter} className="grid min-w-0 gap-2">
              <div className="flex items-center gap-3">
                <Label htmlFor={id + letter} className="text-lg">
                  {letter}
                </Label>
                <Input
                  id={id + letter}
                  aria-label={label}
                  placeholder={label}
                  dir="auto"
                  className="h-10 min-w-0 md:text-base"
                  value={name}
                  onChange={(e) => change(i, { name: e.target.value })}
                />
              </div>
              <Textarea
                aria-label={m.items.replace("{set}", letter)}
                ref={i === 0 ? first : undefined}
                wrap="off"
                className="field-sizing-fixed h-28 md:text-base"
                dir="auto"
                spellCheck={false}
                value={items}
                onChange={(e) => change(i, { items: e.target.value })}
              />
            </div>
          )
        })}
      </div>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.diagram}</h2>
          {total !== undefined && (
            <span className="text-sm tabular-nums">
              {m.total} · {total.toLocaleString(lang)}
            </span>
          )}
        </div>
        {error ? (
          <p
            role={error === "empty" ? "status" : "alert"}
            className={
              error === "empty"
                ? "text-sm text-muted-foreground"
                : "text-sm text-destructive"
            }
          >
            {m[error]}
          </p>
        ) : (
          <>
            <Diagram
              svg={svg}
              lists={lists}
              counts={counts!}
              label={m.diagram}
              description={labels!.join("\n")}
            />
            <p className="text-center text-sm text-muted-foreground">
              {m.scale}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Button onClick={() => save(true)}>
                <Download />
                {m.png}
              </Button>
              <Button variant="outline" onClick={() => save(false)}>
                <Download />
                {m.svg}
              </Button>
            </div>
            {status === "failed" && (
              <p role="alert" className="text-sm text-destructive">
                {m.failed}
              </p>
            )}
            <div className="grid min-w-0 gap-2 border-t pt-3">
              <Label htmlFor={id}>{m.region}</Label>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  id={id}
                  className="h-11 min-w-0 flex-1 basis-48 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
                  value={selected}
                  onChange={(e) => setSelected(Number(e.target.value))}
                >
                  {labels!.map((label, i) => (
                    <option value={i + 1} key={i}>
                      {label}
                    </option>
                  ))}
                </select>
                <ToolCopyButton
                  key={items}
                  value={items}
                  copyLabel={m.copy}
                  copiedLabel={m.copied}
                  failedLabel={m.copyFailed}
                />
              </div>
              {items ? (
                <Textarea
                  aria-label={m.members}
                  readOnly
                  dir="auto"
                  wrap="off"
                  className="field-sizing-fixed h-24"
                  value={items}
                />
              ) : (
                <p role="status" className="text-sm text-muted-foreground">
                  {m.none}
                </p>
              )}
            </div>
          </>
        )}
      </section>
    </fieldset>
  )
}
