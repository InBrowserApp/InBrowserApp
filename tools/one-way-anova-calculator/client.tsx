/// <reference lib="es2023.intl" />
import { useId, useRef, useState, useCallback } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { analyze, example } from "./core/anova"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 sm:p-5"

export default function OneWayAnovaCalculator({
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
              input.current!.focus()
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
        {output?.tables.map(({ title, head, rows }) => (
          <div
            key={title}
            role="region"
            aria-label={title}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling on narrow screens.
            tabIndex={0}
            className="max-h-72 overflow-auto rounded-lg border focus-visible:ring-2 focus-visible:ring-ring"
          >
            <table className="w-full text-end text-sm [overflow-wrap:normal] tabular-nums">
              <caption className="p-2 text-start font-medium">{title}</caption>
              <thead className="bg-muted">
                <tr>
                  {head.map((label) => (
                    <th
                      key={label}
                      scope="col"
                      aria-label={label}
                      className="px-1.5 py-1.5 text-end first:text-start lg:px-2"
                    >
                      {label === m.sd || label === m.count ? (
                        <abbr title={label}>{label === m.sd ? "SD" : "n"}</abbr>
                      ) : (
                        label
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {rows.map(([label, ...values]) => (
                  <tr key={label}>
                    <th
                      className="px-1.5 py-1.5 text-start font-normal lg:px-2"
                      scope="row"
                    >
                      {label}
                    </th>
                    {values.map((value, i) => (
                      <td
                        key={i}
                        className="px-1.5 py-1.5 whitespace-nowrap lg:px-2"
                      >
                        <bdi dir="ltr">{value}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </section>
    </div>
  )
}

function report(
  r: Extract<ReturnType<typeof analyze>, { p: number }>,
  m: Messages,
  lang: string
) {
  const means = new Intl.NumberFormat(lang, { maximumFractionDigits: 41 })
  const format = new Intl.NumberFormat(lang, { maximumSignificantDigits: 6 })
  const scientific = new Intl.NumberFormat(lang, {
    notation: "scientific",
    maximumSignificantDigits: 6,
  })
  const show = (value: number) =>
    (Math.abs(value) >= 1e9 || (value !== 0 && Math.abs(value) < 1e-5)
      ? scientific
      : format
    ).format(value)
  const { p, f, eta, between, within, df1, df2, msBetween, msWithin } = r
  const probability =
    p < 1e-12
      ? "< " + show(1e-12)
      : [0.1, 0.05, 0.01, 0.001].includes(Number(p.toPrecision(6)))
        ? p.toLocaleString(lang, { maximumSignificantDigits: 17 })
        : show(p)
  const stats = [
    [m.p, probability],
    [m.f, show(f)],
    [m.eta, eta > 0.999999 ? "> " + show(0.999999) : show(eta)],
  ]
  const tables = [
    {
      title: m.anova,
      head: [m.source, "SS", "df", "MS"],
      rows: [
        [m.between, show(between), show(df1), show(msBetween)],
        [m.within, show(within), show(df2), show(msWithin)],
        [m.total, show(between + within), show(df1 + df2), "—"],
      ],
    },
    {
      title: m.summary,
      head: [m.group, m.count, m.mean, m.sd],
      rows: r.summary.map(({ count, mean, sd }, i) => [
        show(i + 1),
        show(count),
        means.format(mean as `${number}`),
        show(sd),
      ]),
    },
  ]
  const copy = [
    m.title,
    m.method,
    ...stats.map((row) => row.join("\t")),
    ...tables.flatMap(({ title, head, rows }) => [
      "",
      title,
      head.join("\t"),
      ...rows.map((row) => row.join("\t")),
    ]),
  ].join("\n")
  return { stats, tables, copy }
}
