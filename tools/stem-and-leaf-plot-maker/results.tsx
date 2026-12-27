import { useLayoutEffect, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Messages } from "./client"
import type { Plot } from "./core/plot"

const statistics = ["count", "min", "median", "max"] as const

function lines({ rows, b }: Plot) {
  const left = Math.max(1, ...rows.map((row) => row?.b.length ?? 0))
  const middle = Math.max(...rows.map((row) => row?.stem.length ?? 0))
  const prefix = (text: string) => (b ? text.padStart(left) + " | " : "")
  return rows.map((row) => {
    if (!row) return prefix("") + "⋮".padStart(middle)
    const range = row.range ? " [" + row.range + "]" : ""
    return (
      prefix(row.b.split(" ").reverse().join(" ")) +
      row.stem.padStart(middle) +
      range +
      " | " +
      row.a
    ).trimEnd()
  })
}

export function Results({
  plot,
  lang,
  m,
  resultKey,
}: {
  resultKey: string
  plot: Plot
  lang: string
  m: Messages
}) {
  const { a, b, key, unit, rows } = plot
  const region = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    region.current!.scrollTop = 0
  }, [resultKey])
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 4,
  }).format
  function sampleLabel(letter: "A" | "B", name: string) {
    return (
      <>
        <bdi className="max-sm:sr-only">{name}</bdi>
        <span aria-hidden className="sm:hidden">
          {letter}
        </span>
      </>
    )
  }
  const title = b ? m.comparison : m.plot
  const formula = key.stem + " | " + key.leaf + " = " + format(key.value)
  const notes = [b && m.read, rows.includes(null) && m.gap].filter(Boolean)
  const samples = [{ name: m.a, stats: a }]
  if (b) samples.push({ name: m.b, stats: b })
  function exportText() {
    // Keep the order of the columns and equation in bidirectional text editors.
    const rtl = lang === "ar" || lang === "he"
    const label = (name: string) => (rtl ? "\u2068" + name + "\u2069" : name)
    const header = b ? [m.b, m.stem, m.a] : [m.stem, m.leaves]
    return [
      title,
      (rtl ? "\u200e" : "") + header.map(label).join(" | "),
      "",
      ...lines(plot).map((line) => (rtl ? "\u200e" + line : line)),
      "",
      m.unit + " = " + format(unit),
      m.key + "   " + (rtl ? "\u2066" + formula + "\u2069" : formula),
      ...notes,
      ...samples.flatMap(({ name, stats }) => [
        "",
        name,
        ...statistics.map((k) => m[k] + "  " + format(stats[k])),
      ]),
    ].join("\n")
  }
  return (
    <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
      <h2 className="font-medium">{title}</h2>
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <span>
          {m.key}{" "}
          <bdi dir="ltr" className="font-mono font-medium">
            {formula}
          </bdi>
        </span>
        <span>
          {m.unit}{" "}
          <bdi dir="ltr" className="font-medium">
            {format(unit)}
          </bdi>
        </span>
      </div>
      <div
        className="max-h-96 overflow-auto rounded-lg border"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling through long plots.
        tabIndex={0}
        role="region"
        ref={region}
        aria-label={title}
        dir="ltr"
      >
        <table aria-label={title} className="w-full table-fixed text-sm">
          <thead className="sticky top-0 bg-muted">
            <tr>
              {b && (
                <th
                  scope="col"
                  className="p-2 text-right font-medium max-sm:px-1"
                >
                  {sampleLabel("B", m.b)}
                </th>
              )}
              <th
                scope="col"
                className={
                  rows.some((row) => row && row.stem.length > 7)
                    ? "w-28 p-2 font-medium"
                    : "w-20 p-2 font-medium"
                }
              >
                <bdi>{m.stem}</bdi>
              </th>
              <th scope="col" className="p-2 text-left font-medium max-sm:px-1">
                {b ? sampleLabel("A", m.a) : <bdi>{m.leaves}</bdi>}
              </th>
            </tr>
          </thead>
          <tbody className="font-mono text-base tabular-nums">
            {rows.map((row, i) =>
              row ? (
                <tr key={i} className="border-t">
                  {b && (
                    <td className="px-2 py-1.5 text-right align-top">
                      <div className="flex flex-row-reverse flex-wrap gap-x-[1ch]">
                        {row.b &&
                          row.b
                            .split(" ")
                            .map((leaf, j) => <span key={j}>{leaf} </span>)}
                      </div>
                    </td>
                  )}
                  <th
                    scope="row"
                    className="border-x bg-muted/50 px-1 py-1.5 align-top font-semibold"
                  >
                    {row.stem}
                    {row.range && (
                      <span className="block text-xs font-normal text-muted-foreground">
                        {row.range}
                      </span>
                    )}
                  </th>
                  <td className="px-2 py-1.5 align-top">{row.a}</td>
                </tr>
              ) : (
                <tr key={i} className="border-t">
                  <td
                    colSpan={b ? 3 : 2}
                    className="py-1 text-center"
                    aria-label={m.gap}
                  >
                    ⋮
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
      {notes.length > 0 && (
        <p className="text-sm text-muted-foreground">{notes.join(" ")}</p>
      )}
      <ExportActions key={resultKey} m={m} exportText={exportText} />
      <div className="grid gap-4 sm:grid-cols-2">
        {samples.map(({ name, stats }) => (
          <div
            key={name}
            className={b ? "sm:ltr:first:order-last" : "sm:col-span-2"}
          >
            <h3 className="mb-1 text-sm font-medium">{name}</h3>
            <dl className="text-sm">
              {statistics.map((k) => (
                <div
                  key={k}
                  className="flex flex-wrap justify-between gap-x-2 border-t py-1.5"
                >
                  <dt className="text-muted-foreground">{m[k]}</dt>
                  <dd className="font-medium tabular-nums" dir="ltr">
                    {format(stats[k])}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  )
}

function ExportActions({
  m,
  exportText,
}: {
  m: Messages
  exportText: () => string
}) {
  const [failed, setFailed] = useState(false)
  function download() {
    try {
      downloadBlob(
        new Blob([exportText()], { type: "text/plain;charset=utf-8" }),
        "stem-and-leaf.txt"
      )
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <ToolCopyButton
          value={exportText}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
        <Button size="sm" variant="outline" onClick={download}>
          <Download />
          {m.download}
        </Button>
      </div>
      {failed && (
        <p role="alert" className="text-sm text-destructive">
          {m.downloadError}
        </p>
      )}
    </>
  )
}
