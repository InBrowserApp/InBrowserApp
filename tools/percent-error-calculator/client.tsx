import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, formatter } from "./core/errors"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function PercentErrorCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [reference, setReference] = useState("100")
  const [readings, setReadings] = useState("98")
  const empty = !reference.trim() && !readings.trim()
  const result = calculate(reference, readings, lang)
  const error =
    result.kind === "line"
      ? m.line.replace("{line}", result.line.toLocaleString(lang))
      : result.kind === "limit"
        ? m.limit
        : null
  const format = formatter(lang)
  const labels = [m.measured, m.absolute, m.relative, m.percent]
  const rows =
    result.kind === "valid"
      ? result.rows.map(({ reading, absolute, relative }) => [
          reading,
          format(absolute),
          format(relative),
          format(relative, true),
        ])
      : []
  const first = rows[0]
  const zero = result.kind === "valid" && result.zero
  function copy() {
    const ref = reference.trim()
    return [[m.reference, ...labels], ...rows.map((row) => [ref, ...row])]
      .map((row) => row.join("\t"))
      .join("\n")
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label className="text-base leading-snug" htmlFor={id}>
            {m.reference}
          </Label>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 whitespace-normal"
            onClick={() => {
              setReference(empty ? "100" : "")
              setReadings(empty ? "98\n100\n102" : "")
              input.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Input
          ref={input}
          id={id}
          dir="ltr"
          value={reference}
          placeholder="100"
          autoComplete="off"
          aria-invalid={result.kind === "invalid"}
          aria-describedby={
            result.kind === "invalid" ? id + "invalid" : undefined
          }
          onChange={(e) => setReference(e.target.value)}
        />
        {result.kind === "invalid" && (
          <p
            id={id + "invalid"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
        <Label className="mt-1 text-base leading-snug" htmlFor={id + "values"}>
          {m.measured}
        </Label>
        <Textarea
          id={id + "values"}
          dir="ltr"
          value={readings}
          placeholder={"98\n100\n102"}
          spellCheck={false}
          aria-invalid={!!error}
          aria-describedby={id + "hint"}
          className="field-sizing-fixed h-28 resize-y font-mono text-base leading-7"
          onChange={(e) => setReadings(e.target.value)}
        />
        <div id={id + "hint"} className="grid gap-1 text-sm">
          {error && (
            <p role="alert" className="text-destructive">
              {error}
            </p>
          )}
          <p className="text-muted-foreground">{m.hint}</p>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 tabular-nums sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-medium">{m.percent}</h2>
          <ToolCopyButton
            key={first ? reference + "\n" + readings : ""}
            disabled={!first}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        {rows.length > 1 ? (
          <div
            role="region"
            aria-label={m.percent}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard users need to scroll long lists of readings.
            tabIndex={0}
            className="@container max-h-96 overflow-auto focus-visible:outline-2 focus-visible:outline-ring"
          >
            <table className="w-full text-start text-sm @max-xl:block">
              <thead className="sticky top-0 bg-muted @max-xl:sr-only">
                <tr>
                  {labels.map((label) => (
                    <th
                      key={label}
                      scope="col"
                      className="px-1 py-2 text-start font-medium"
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="@max-xl:grid">
                {rows.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b last:border-0 @max-xl:grid @max-xl:gap-1.5 @max-xl:py-3"
                  >
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className="last:font-semibold @max-xl:flex @max-xl:flex-wrap @max-xl:justify-between @max-xl:gap-x-3 @xl:px-1 @xl:py-3 @xl:not-first:whitespace-nowrap"
                      >
                        <span
                          aria-hidden="true"
                          className="text-muted-foreground @xl:hidden"
                        >
                          {labels[j]}
                        </span>
                        <bdi dir="ltr">{cell}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div role="status" className="grid gap-4">
            <div className="border-b pb-5 text-2xl font-semibold sm:text-3xl">
              <bdi dir="ltr">{first?.[3] ?? "—"}</bdi>
            </div>
            <dl className="grid gap-3">
              {[m.absolute, m.relative].map((label, i) => (
                <div
                  key={label}
                  className="flex flex-wrap items-baseline justify-between gap-2"
                >
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-xl font-medium">
                    <bdi dir="ltr">{first?.[i + 1] ?? "—"}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        {zero && first && (
          <p role="status" className="text-sm text-muted-foreground">
            {m.zero}
          </p>
        )}
      </div>
    </div>
  )
}
