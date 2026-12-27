import { useId, useRef, useState, useCallback } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { analyze, example } from "./core/kruskal"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 sm:p-5"

export default function KruskalWallisTestCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState("")
  const attach = useCallback((node: HTMLTextAreaElement | null) => {
    input.current = node
    if (node) setText(node.value)
  }, [])
  const result = analyze(text, lang)
  const issue =
    result.error === "invalid"
      ? m.invalid
          .replace("{row}", result.row.toLocaleString(lang))
          .replace("{column}", result.column.toLocaleString(lang))
      : result.error === "constant" || result.error === "limit"
        ? m[result.error]
        : null
  const output = result.error ? null : report(result, m, lang)
  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-2">
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <Button
            size="sm"
            variant={text ? "ghost" : "outline"}
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              setText(text ? "" : example)
              input.current?.focus()
            }}
          >
            {text ? <Eraser /> : <BookOpen />}
            {text ? m.clear : m.example}
          </Button>
        </div>
        <p id={id + "guide"} className="text-sm text-muted-foreground">
          {m.guide}
        </p>
        <Textarea
          id={id}
          ref={attach}
          dir="ltr"
          wrap="off"
          spellCheck={false}
          className="field-sizing-fixed h-52 resize-y font-mono text-base [tab-size:8] md:min-h-64 md:grow"
          placeholder={example}
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-invalid={!!issue}
          aria-describedby={id + "guide" + (issue ? " " + id + "error" : "")}
        />
        <p
          id={id + "error"}
          aria-live="polite"
          className="text-sm text-destructive empty:sr-only"
        >
          {issue}
        </p>
      </div>
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.title}</h2>
          {output && (
            <ToolCopyButton
              key={output.copy}
              value={output.copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.method}</p>
        <div role="status">
          {output ? (
            <dl className="divide-y">
              {output.stats.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2"
                >
                  <dt>{label}</dt>
                  <dd dir="ltr" className="font-semibold tabular-nums">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">
              {issue ? "—" : result.error === "few" ? m.few : m.empty}
            </p>
          )}
        </div>
        {output?.warning && (
          <p className="text-sm text-muted-foreground">{output.warning}</p>
        )}
        {output && (
          <div
            role="region"
            aria-label={m.summary}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling on narrow screens.
            tabIndex={0}
            className="max-h-72 overflow-auto rounded-lg border focus-visible:ring-2 focus-visible:ring-ring"
          >
            <table className="w-full text-end text-sm [overflow-wrap:normal] tabular-nums">
              <caption className="p-2 text-start font-medium">
                {m.summary}
              </caption>
              <thead className="bg-muted text-xs sm:text-sm">
                <tr>
                  {output.head.map((label) => (
                    <th
                      key={label}
                      scope="col"
                      aria-label={label}
                      className="px-1 py-1.5 text-end first:text-start sm:px-1.5 lg:px-2"
                    >
                      {label === m.count ? <abbr title={label}>n</abbr> : label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {output.rows.map(([label, ...values]) => (
                  <tr key={label}>
                    <th
                      className="px-1 py-1.5 text-start font-normal sm:px-1.5 lg:px-2"
                      scope="row"
                    >
                      {label}
                    </th>
                    {values.map((value, i) => (
                      <td
                        key={i}
                        className="px-1 py-1.5 whitespace-nowrap sm:px-1.5 lg:px-2"
                      >
                        <bdi dir="ltr">{value}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

function report(
  r: Extract<ReturnType<typeof analyze>, { p: number }>,
  m: Messages,
  lang: string
) {
  const show = (n: number) =>
    n.toLocaleString(lang, { maximumSignificantDigits: 6 })
  const { p, h, df } = r
  const probability =
    p < 1e-12
      ? "< 10⁻¹²"
      : p.toLocaleString(lang, { maximumSignificantDigits: 8 })
  const stats = [
    [m.p, probability],
    [m.h, show(h)],
    [m.df, show(df)],
  ]
  const head = [m.group, m.count, m.mean, m.sum]
  const rows = r.summary.map(({ count, mean, sum }, i) => [
    show(i + 1),
    show(count),
    mean.toLocaleString(lang, { maximumFractionDigits: 6 }),
    sum.toLocaleString(lang),
  ])
  const warning = r.small ? m.small : ""
  const copy = [
    m.title,
    m.method,
    ...stats.map((row) => row.join("\t")),
    warning,
    m.summary,
    head.join("\t"),
    ...rows.map((row) => row.join("\t")),
  ].join("\n")
  return { stats, head, rows, warning, copy }
}
