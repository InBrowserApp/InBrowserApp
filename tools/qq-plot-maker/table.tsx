import { writeCsv } from "@workspace/record-csv"
import { Button } from "@workspace/ui/components/ui/button"
import { ChevronLeft, ChevronRight } from "@workspace/ui/icons"
import type { Comparison } from "./core/quantiles"
import type { Messages } from "./client"

function headers(m: Messages, two: boolean) {
  return [
    m.rank,
    m.position + " (%)",
    two ? m.a : "Z",
    two ? m.b : m.a,
    ...(two ? [] : [m.reference]),
  ]
}

export function csv(result: Comparison, m: Messages, two: boolean) {
  const contents = writeCsv(
    headers(m, two),
    result.points.map((p, i) => [
      i + 1,
      Number((p.probability * 100).toPrecision(15)),
      p.x,
      p.y,
      ...(two ? [] : [p.reference ?? ""]),
    ])
  )
  return new Blob(["\uFEFF", contents], { type: "text/csv;charset=utf-8" })
}

const size = 10
export function Pairs({
  m,
  lang,
  two,
  result,
  page,
  go,
}: {
  m: Messages
  lang: string
  two: boolean
  result: Comparison
  page: number
  go: (page: number) => void
}) {
  const { points, line } = result
  const compact = ["#", "p (%)", two ? "A" : "Z", two ? "B" : "A", m.reference]
  const start = page * size
  const end = Math.min(start + size, points.length)
  const number = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 8,
    useGrouping: false,
  })
  const probability = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  const label = (n: number) => n.toLocaleString(lang)
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-medium">{m.pairs}</h2>
        <div className="flex items-center gap-2">
          {points.length > size && (
            <Button
              size="icon"
              variant="outline"
              className="size-11"
              disabled={page === 0}
              aria-label={m.previous}
              title={m.previous}
              onClick={() => go(page - 1)}
            >
              <ChevronLeft className="rtl:rotate-180" />
            </Button>
          )}
          <span aria-live="polite" className="text-sm">
            <bdi dir="ltr">
              {label(start + 1) +
                "–" +
                label(end) +
                " / " +
                label(points.length)}
            </bdi>
          </span>
          {points.length > size && (
            <Button
              size="icon"
              variant="outline"
              className="size-11"
              disabled={end === points.length}
              aria-label={m.next}
              title={m.next}
              onClick={() => go(page + 1)}
            >
              <ChevronRight className="rtl:rotate-180" />
            </Button>
          )}
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        {two ? m.twoHint : line ? m.normalHint : m.flat}
      </p>
      <div
        className="overflow-x-auto"
        aria-label={m.pairs}
        role="region"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Scroll full-precision values with the keyboard.
        tabIndex={0}
      >
        <table
          aria-label={m.pairs}
          className="w-full text-end text-xs tabular-nums sm:text-sm [&_tbody]:whitespace-nowrap [&_td]:px-0.5 [&_td]:py-2 sm:[&_td]:px-1 [&_th]:px-0.5 [&_th]:py-2 [&_th]:text-end [&_th]:font-medium sm:[&_th]:px-1"
        >
          <thead className="bg-muted">
            <tr>
              {headers(m, two).map((label, i) => (
                <th key={i} scope="col" aria-label={label} title={label}>
                  <span className="hidden sm:inline">{label}</span>
                  <bdi className="sm:hidden">{compact[i]}</bdi>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {points.slice(start, end).map((p, i) => (
              <tr key={i}>
                <th scope="row">{label(start + i + 1)}</th>
                <td>
                  <bdi dir="ltr">{probability.format(p.probability * 100)}</bdi>
                </td>
                <td>
                  <bdi dir="ltr">{number.format(p.x)}</bdi>
                </td>
                <td>
                  <bdi dir="ltr">{number.format(p.y)}</bdi>
                </td>
                {!two && (
                  <td>
                    <bdi dir="ltr">
                      {p.reference === null ? "—" : number.format(p.reference)}
                    </bdi>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
