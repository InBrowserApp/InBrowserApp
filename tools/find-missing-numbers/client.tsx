import { useEffect, useId, useMemo, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  entryLimit,
  findMissing,
  individualLimit,
  parseList,
  previewLimit,
} from "./core/missing"
import type english from "./messages/en.json"

export type Messages = typeof english
const sample = "0012\n0010\n0012\n0015"
const card = "flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 sm:p-5"
const editor = "field-sizing-fixed h-36 resize-y font-mono md:h-48 md:text-base"
const button = "h-auto min-h-10 max-w-full whitespace-normal"

export default function FindMissingNumbers({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [source, setSource] = useState(sample)
  const [bounds, setBounds] = useState({ start: "", end: "" })
  const [grouped, setGrouped] = useState(false)
  const [revision, setRevision] = useState(0)
  const parsed = useMemo(() => parseList(source), [source])
  const list = parsed.kind === "ready" ? parsed : null
  const result = list
    ? findMissing(list, bounds.start, bounds.end, grouped)
    : null
  const output = result?.kind === "result" ? result : null
  const number = (text: string, value: number) =>
    text.replace("{n}", value.toLocaleString(lang))
  const listError =
    parsed.kind === "invalid"
      ? number(m.invalid, parsed.entries)
      : parsed.kind === "large"
        ? number(m.large, entryLimit)
        : null
  const rangeError = result && result.kind !== "result" ? result : null
  const error = listError ?? (rangeError && m[rangeError.kind])
  const filled = source || bounds.start || bounds.end
  return (
    <fieldset
      disabled={!ready}
      data-missing-number-editor=""
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
      onChange={() => setRevision((n) => n + 1)}
    >
      <div className={card}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="font-semibold">
            {m.list}
          </label>
          <Button
            className={button}
            variant="ghost"
            size="sm"
            onClick={() => {
              setSource(filled ? "" : sample)
              setBounds({ start: "", end: "" })
              setGrouped(false)
              input.current?.focus()
            }}
          >
            {filled ? <Eraser /> : <BookOpen />}
            {filled ? m.clear : m.example}
          </Button>
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <Textarea
          ref={input}
          id={id}
          className={editor}
          dir="ltr"
          spellCheck={false}
          value={source}
          onChange={(e) => setSource(e.target.value)}
          aria-invalid={!!listError}
          aria-describedby={id + (listError ? "error" : "hint")}
        />
        <div className="grid min-w-0 grid-cols-2 gap-3">
          {(["start", "end"] as const).map((key) => (
            <label
              key={key}
              className="flex min-w-0 flex-col justify-end gap-1.5 text-sm font-medium"
            >
              {m[key]}
              <Input
                dir="ltr"
                inputMode="numeric"
                autoComplete="off"
                className="h-11 font-mono md:text-base"
                placeholder={
                  list ? (key === "start" ? list.min : list.max) : m.auto
                }
                value={bounds[key]}
                aria-invalid={rangeError?.[key] ?? false}
                aria-describedby={rangeError?.[key] ? id + "error" : undefined}
                onChange={(e) =>
                  setBounds({ ...bounds, [key]: e.target.value })
                }
              />
            </label>
          ))}
        </div>
      </div>
      <div className={card}>
        <h2
          aria-live="polite"
          className="flex min-h-10 flex-wrap items-center justify-between gap-2 font-semibold"
        >
          {m.missing}{" "}
          <bdi className="text-2xl tabular-nums">
            {output?.count.toLocaleString(lang) ?? "—"}
          </bdi>
        </h2>
        {list && (
          <dl className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <div className="flex flex-wrap gap-1.5">
              <dt>{m.unique}</dt>
              <dd className="font-medium text-foreground">
                {list.values.length.toLocaleString(lang)}
              </dd>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <dt>{m.repeats}</dt>
              <dd className="font-medium text-foreground">
                {list.repeats.toLocaleString(lang)}
              </dd>
            </div>
          </dl>
        )}
        {output && output.count > 0n ? (
          <>
            <Textarea
              aria-label={m.missing}
              dir="ltr"
              className={editor + " flex-1 basis-36 md:basis-48"}
              wrap="off"
              readOnly
              value={output.preview}
            />
            {output.truncated && (
              <p className="text-sm text-muted-foreground">
                {number(m.preview, previewLimit)}
              </p>
            )}
            {output.forced ? (
              <p className="text-sm text-muted-foreground">
                {number(m.grouped, individualLimit)}
              </p>
            ) : (
              <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
                <Checkbox
                  checked={grouped}
                  onCheckedChange={(value) => setGrouped(value === true)}
                />
                {m.ranges}
              </label>
            )}
            <ToolCopyButton
              key={revision + ":" + String(output.ranges)}
              value={output.copy}
              variant="default"
              size="default"
              className={button}
              copyLabel={output.ranges ? m.copyRanges : m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </>
        ) : error ? (
          <p
            id={id + "error"}
            role="alert"
            className="my-auto rounded-lg bg-destructive/5 p-4 text-sm text-destructive"
          >
            {error}
          </p>
        ) : (
          <p
            role="status"
            className="my-auto rounded-lg bg-muted/50 p-4 text-center text-sm text-muted-foreground"
          >
            {output ? m.complete : m.empty}
          </p>
        )}
      </div>
    </fieldset>
  )
}
