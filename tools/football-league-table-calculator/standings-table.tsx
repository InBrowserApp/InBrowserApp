import { columns, type Row } from "./core/table"
import type english from "./messages/en.json"
const short = {
  played: "pShort",
  wins: "wShort",
  draws: "dShort",
  losses: "lShort",
  gf: "gfShort",
  ga: "gaShort",
  gd: "gdShort",
  points: "ptsShort",
} as const
export function StandingsTable({
  rows,
  teams,
  done,
  number,
  m,
}: {
  rows: Row[]
  teams: string[]
  done: number
  number: Intl.NumberFormat
  m: typeof english
}) {
  return (
    <div className="overflow-x-auto">
      <table
        aria-label={m.table}
        className="w-full text-center text-xs tabular-nums max-[440px]:block sm:text-sm"
      >
        <thead className="text-xs text-muted-foreground max-[440px]:sr-only">
          <tr className="border-b">
            <th className="p-1" aria-label={m.rank}>
              #
            </th>
            <th className="w-full px-2 py-2 text-start">{m.team}</th>
            {columns.map((key) => (
              <th
                key={key}
                className="px-1 py-2 whitespace-nowrap sm:px-2"
                aria-label={m[key]}
              >
                <abbr className="no-underline" title={m[key]}>
                  {m[short[key]]}
                </abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-[440px]:block">
          {rows.map((row) => (
            <tr
              key={row.index}
              className="border-b last:border-0 max-[440px]:grid max-[440px]:grid-cols-7 max-[440px]:items-center max-[440px]:py-2"
            >
              <td className="p-1 text-muted-foreground">
                {done ? number.format(row.rank) : "–"}
              </td>
              <th
                scope="row"
                className="min-w-16 px-1 py-3 text-start font-medium max-[440px]:col-span-4 max-[440px]:py-1 max-[440px]:text-sm sm:min-w-24 sm:px-2"
              >
                <bdi>{teams[row.index]}</bdi>
              </th>
              {columns.map((key) => (
                <td
                  key={key}
                  className="px-1 py-2 whitespace-nowrap last:bg-muted last:font-bold max-[440px]:px-0 max-[440px]:py-1 max-[440px]:last:col-span-2 max-[440px]:last:col-start-6 max-[440px]:last:row-start-1 max-[440px]:last:rounded sm:px-2"
                >
                  <span
                    aria-hidden="true"
                    className={
                      key === "points"
                        ? "me-1 min-[440px]:hidden"
                        : "block text-muted-foreground min-[440px]:hidden"
                    }
                  >
                    {key === "points" ? m.points : m[short[key]]}
                  </span>
                  <bdi dir="ltr">
                    {key === "gd" && row.gd > 0 ? "+" : ""}
                    {number.format(row[key])}
                  </bdi>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
