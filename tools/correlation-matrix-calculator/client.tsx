import { useEffect, useId, useMemo, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, FileText } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { analyze, exportMatrix, type Method } from "./core/matrix"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function CorrelationMatrixCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [text, setText] = useState(m.sample)
  const [header, setHeader] = useState(true)
  const [method, setMethod] = useState<Method>("pearson")
  const result = useMemo(
    () => analyze(text, header, method, lang),
    [text, header, method, lang]
  )
  const error = result.error
  const invalid = !!error && error !== "empty"
  const files = result.matrix && exportMatrix(result.names, result.matrix, lang)
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
  const empty = !text.trim()
  const Action = empty ? FileText : Eraser
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] [&_[data-slot=button]]:h-auto [&_[data-slot=button]]:min-h-10 [&_[data-slot=button]]:max-w-full [&_[data-slot=button]]:whitespace-normal"
    >
      <div className="grid min-w-0 gap-3 rounded-xl border p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="font-medium">
            {m.data}
          </label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setText(empty ? m.sample : "")
              if (empty) setHeader(true)
              area.current?.focus()
            }}
          >
            <Action />
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          id={id}
          ref={area}
          className="field-sizing-fixed h-52 resize-y font-mono text-base [tab-size:4] sm:text-sm"
          dir="ltr"
          spellCheck={false}
          wrap="off"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-invalid={invalid}
          aria-describedby={invalid ? id + "error" : id + "hint"}
        />
        {invalid && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {error === "invalid"
              ? m.invalid
                  .replace("{row}", String(result.row))
                  .replace("{column}", String(result.column))
              : m[error]}
          </p>
        )}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <label className="flex min-h-9 items-center gap-2 text-sm">
          <Checkbox
            checked={header}
            onCheckedChange={(v) => setHeader(v === true)}
          />
          {m.header}
        </label>
        <div
          role="group"
          aria-label={m.method}
          className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1"
        >
          {(["pearson", "spearman"] as const).map((k) => (
            <Button
              key={k}
              variant={method === k ? "default" : "ghost"}
              aria-pressed={method === k}
              onClick={() => setMethod(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border p-4">
        <h2 className="font-medium" aria-live="polite">
          {m.matrix} · {m[method]}
        </h2>
        {result.matrix && files ? (
          <>
            <div
              className="max-h-[32rem] overflow-auto rounded-lg border"
              role="region"
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard access to both scroll axes.
              tabIndex={0}
              aria-label={m.matrix}
            >
              <table className="w-full border-separate border-spacing-0 text-center text-sm tabular-nums [&_th]:bg-muted [&_th]:p-2 [&_th]:font-medium [&_th_bdi]:inline-block [&_th_bdi]:w-max [&_th_bdi]:max-w-24 [&_th_bdi]:hyphens-auto">
                <thead className="sticky top-0 z-10">
                  <tr>
                    <td className="sticky start-0 bg-muted" />
                    {result.names.map((name) => (
                      <th scope="col" key={name} className="min-w-20">
                        <bdi>{name}</bdi>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.matrix.map((row, i) => (
                    <tr key={i}>
                      <th className="sticky start-0 min-w-20" scope="row">
                        <bdi>{result.names[i]}</bdi>
                      </th>
                      {row.map(({ r, n }, j) => (
                        <td
                          key={j}
                          className="border border-background px-2 py-3"
                          dir="ltr"
                          style={
                            r === null
                              ? undefined
                              : {
                                  backgroundColor: `rgb(${r < 0 ? "234 88 12" : "13 148 136"} / ${Math.abs(r) * 0.37})`,
                                }
                          }
                        >
                          <div className="font-semibold">
                            {r === null
                              ? "—"
                              : number.format(Number(r.toFixed(3)) || 0)}
                          </div>
                          <div className="text-xs">n = {number.format(n)}</div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div dir="ltr" className="flex items-center gap-2 text-xs">
              <bdi>{m.negative}</bdi> −1
              <div className="h-2 min-w-6 flex-1 rounded bg-linear-to-r from-orange-600/40 via-transparent to-teal-600/40" />
              +1 <bdi>{m.positive}</bdi>
            </div>
            <p className="text-sm text-muted-foreground">{m.note}</p>
            <div className="flex flex-wrap gap-2">
              <ToolCopyButton
                key={files.copy}
                value={files.copy}
                size="default"
                variant="default"
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
              <Button
                variant="outline"
                onClick={() =>
                  downloadBlob(
                    new Blob(["\uFEFF", files.csv], {
                      type: "text/csv;charset=utf-8",
                    }),
                    method + "-correlation.csv"
                  )
                }
              >
                <Download />
                {m.download}
              </Button>
            </div>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            {invalid ? m.note : m.empty}
          </p>
        )}
      </div>
    </fieldset>
  )
}
