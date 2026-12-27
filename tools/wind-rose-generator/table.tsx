import { frequency, type Rose } from "./core/wind"
import type { Messages } from "./client"

export function FrequencyTable({
  m,
  lang,
  result,
}: {
  m: Messages
  lang: string
  result: Rose
}) {
  const percent = frequency(lang)
  function line(row: {
    name: string
    count: number
    degrees?: number
    bands?: number[]
  }) {
    return (
      <tr key={row.name}>
        <th scope="row" colSpan={row.bands ? 1 : 2} className="text-start">
          <bdi>{row.name}</bdi>
          {row.degrees !== undefined && (
            <span className="block text-muted-foreground">
              <bdi dir="ltr">{row.degrees.toLocaleString(lang)}°</bdi>
            </span>
          )}
        </th>
        {row.bands ? (
          row.bands.map((n, i) => <td key={i}>{n.toLocaleString(lang)}</td>)
        ) : (
          <td colSpan={2}>
            <bdi dir="ltr">{result.calmRange}</bdi>
          </td>
        )}
        <td className="hidden sm:table-cell">
          {row.count.toLocaleString(lang)}
        </td>
        <td>
          <bdi dir="ltr">{percent(row.count, result.count)}</bdi>
          <span className="block text-muted-foreground sm:hidden">
            ({row.count.toLocaleString(lang)})
          </span>
        </td>
      </tr>
    )
  }
  return (
    <table
      aria-label={m.table}
      className="w-full table-fixed text-end text-xs tabular-nums sm:text-sm [&_td]:px-0.5 [&_td]:py-2 sm:[&_td]:px-2 [&_th]:px-0.5 [&_th]:py-2 [&_th]:font-medium sm:[&_th]:px-2"
    >
      <thead className="bg-muted">
        <tr>
          <th scope="col" className="text-start">
            {m.from}
          </th>
          {result.ranges.map((band) => (
            <th key={band} scope="col" className="text-end">
              <bdi dir="ltr">{band.replaceAll(" ", "")}</bdi>
            </th>
          ))}
          <th scope="col" className="hidden text-end sm:table-cell">
            {m.total}
          </th>
          <th scope="col" className="w-[28%] text-end sm:w-1/6">
            {m.share}
          </th>
        </tr>
      </thead>
      <tbody className="divide-y">
        {result.rows.map(line)}
        {line({ name: m.calm, count: result.calm })}
      </tbody>
      <tfoot className="border-t bg-muted">
        {line({ name: m.total, count: result.count, bands: result.totals })}
      </tfoot>
    </table>
  )
}
