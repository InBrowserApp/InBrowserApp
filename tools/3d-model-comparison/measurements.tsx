import { dimensionsInMillimeters } from "./core/scale"

import type Messages from "./messages/en.json"
import type { ComparisonPair } from "./viewport"

function formatSize(lang: string, bytes: number) {
  const unit =
    bytes < 1_000 ? "byte" : bytes < 1_000_000 ? "kilobyte" : "megabyte"
  const divisor = unit === "byte" ? 1 : unit === "kilobyte" ? 1_000 : 1_000_000
  return new Intl.NumberFormat(lang, {
    style: "unit",
    unit,
    maximumSignificantDigits: 4,
  }).format(bytes / divisor)
}

export function Measurements({
  sides,
  lang,
  messages: m,
}: {
  sides: ComparisonPair
  lang: string
  messages: typeof Messages
}) {
  const length = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "millimeter",
    maximumSignificantDigits: 5,
  })
  const integer = new Intl.NumberFormat(lang)
  const columns = sides.map(({ model, unit }) =>
    model
      ? [
          ...dimensionsInMillimeters(model.size, model.zUp, unit).map((value) =>
            length.format(value)
          ),
          integer.format(model.triangles),
          formatSize(lang, model.bytes),
        ]
      : []
  )
  const metrics = [m.width, m.height, m.depth, m.triangles, m.fileSize]

  return (
    <section className="grid gap-2">
      <h2 className="text-sm font-medium">{m.measurements}</h2>
      <div className="overflow-hidden rounded-xl border bg-card">
        <table className="w-full table-fixed text-start text-sm">
          <thead className="bg-muted/40">
            <tr className="border-b">
              <th
                className="w-2/5 px-3 py-2 text-start font-medium wrap-anywhere"
                scope="col"
              >
                {m.metric}
              </th>
              <th
                className="px-2 py-2 text-end font-medium wrap-anywhere"
                scope="col"
              >
                {m.original}
              </th>
              <th
                className="px-2 py-2 text-end font-medium wrap-anywhere"
                scope="col"
              >
                {m.revised}
              </th>
            </tr>
          </thead>
          <tbody>
            {metrics.map((label, index) => (
              <tr className="border-b last:border-b-0" key={index}>
                <th
                  scope="row"
                  className="px-3 py-2 text-start font-normal wrap-anywhere"
                >
                  {label}
                </th>
                {columns.map((values, side) => (
                  <td
                    key={side}
                    className="px-2 py-2 text-end wrap-anywhere tabular-nums"
                  >
                    <bdi>{values[index] ?? "—"}</bdi>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
