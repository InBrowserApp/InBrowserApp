import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Download, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { combine, previewLimit, rowLimit } from "./core/product"
import type english from "./messages/en.json"

export type Messages = typeof english
const sample = ["BK\nWH", "S\nM\nL"]
const button = "min-h-10 h-auto min-w-0 whitespace-normal max-w-full"
const editor = "field-sizing-fixed resize-y font-mono md:text-base"

export default function ListCombinationGenerator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const next = useRef(sample.length)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [lists, updateLists] = useState(
    sample.map((text, id) => ({ text, id }))
  )
  const [separator, setSeparator] = useState("-")
  const [revision, setRevision] = useState(0)
  // Reset copy feedback even for edits beyond the preview, without serializing the lists.
  function setLists(values: typeof lists) {
    updateLists(values)
    setRevision((n) => n + 1)
  }
  const filled = lists.some((list) => list.text)
  const inputs = lists.map((list) => list.text)
  const result = combine(inputs, separator)
  const csv = result?.csv
  const label = (template: string, n: number) =>
    template.replace("{n}", n.toLocaleString(lang))
  function focus(key: number) {
    requestAnimationFrame(() => document.getElementById(id + key)?.focus())
  }
  return (
    <fieldset
      data-combination-editor=""
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          size="sm"
          className={button + " max-w-[45%]"}
          variant="ghost"
          onClick={() => {
            setLists(
              sample.map((text, id) => ({ text: filled ? "" : text, id }))
            )
            setSeparator("-")
            focus(0)
          }}
        >
          {filled ? <Eraser /> : <BookOpen />}
          {filled ? m.clear : m.example}
        </Button>
      </div>
      <div
        className={
          lists.length === 2 || lists.length === 4
            ? "grid min-w-0 grid-cols-2 gap-3"
            : "grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3"
        }
      >
        {lists.map((list, i) => (
          <div
            key={list.id}
            className="grid min-w-0 grid-rows-[1fr_auto] gap-1 max-sm:last:odd:col-span-2"
          >
            <div className="flex min-h-10 items-center justify-between gap-1">
              <label htmlFor={id + list.id} className="text-sm font-medium">
                {label(m.list, i + 1)}
              </label>
              {lists.length > 2 && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-10 text-muted-foreground"
                  aria-label={label(m.remove, i + 1)}
                  onClick={() => {
                    const rest = lists.filter((other) => other !== list)
                    setLists(rest)
                    focus((rest[i] ?? rest[i - 1]!).id)
                  }}
                >
                  <Trash2 />
                </Button>
              )}
            </div>
            <Textarea
              id={id + list.id}
              dir="auto"
              spellCheck={false}
              className={editor + " h-28 sm:h-40"}
              value={list.text}
              onChange={(e) =>
                setLists(
                  lists.map((other) =>
                    other === list ? { ...list, text: e.target.value } : other
                  )
                )
              }
            />
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="outline"
          className={button}
          disabled={lists.length === 6}
          onClick={() => {
            const key = next.current++
            setLists([...lists, { id: key, text: "" }])
            focus(key)
          }}
        >
          <Plus />
          {m.add}
        </Button>
        <label className="flex flex-wrap items-center gap-2 text-sm font-medium">
          {m.separator}
          <Input
            dir="auto"
            className="h-10 w-40 md:text-base"
            maxLength={32}
            placeholder={m.none}
            value={separator}
            onChange={(e) => setSeparator(e.target.value)}
          />
        </label>
      </div>
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            aria-live="polite"
            className="flex flex-wrap items-baseline gap-2 font-semibold"
          >
            {m.count}{" "}
            <bdi className="text-xl tabular-nums">
              {(result?.count ?? 0n).toLocaleString(lang)}
            </bdi>
          </h2>
          <div className="grid w-full min-w-0 gap-2 min-[380px]:grid-cols-2 sm:flex sm:w-auto">
            <ToolCopyButton
              key={revision + ":" + separator}
              size="default"
              variant="default"
              className={button}
              value={result?.text ?? ""}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
            <Button
              className={button}
              variant="outline"
              disabled={!csv}
              onClick={() => {
                const content = csv!(lists.map((_, i) => label(m.list, i + 1)))
                downloadBlob(
                  new Blob(["\uFEFF", content], {
                    type: "text/csv;charset=utf-8",
                  }),
                  "combinations.csv"
                )
              }}
            >
              <Download />
              {m.download}
            </Button>
          </div>
        </div>
        {result ? (
          <>
            {!result.text && (
              <p role="alert" className="text-sm text-destructive">
                {csv ? m.copyLimit : label(m.limit, rowLimit)}
              </p>
            )}
            {result.count > previewLimit && (
              <p className="text-sm text-muted-foreground">
                {label(m.first, previewLimit)}
              </p>
            )}
            <Textarea
              aria-label={m.preview}
              dir="auto"
              className={editor + " h-44 bg-background"}
              readOnly
              value={result.preview}
            />
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </div>
    </fieldset>
  )
}
