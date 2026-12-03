import { Check, TriangleAlert } from "@workspace/ui/icons"

import type { Measurement, statusFor } from "./measurements"
import type Messages from "./messages/en.json"

export type ResultRow = Measurement & {
  status: ReturnType<typeof statusFor> | null
}

export function ResultsTable({
  rows,
  messages,
  number,
  delta,
}: {
  rows: ResultRow[]
  messages: typeof Messages
  number: Intl.NumberFormat
  delta: Intl.NumberFormat
}) {
  return (
    <div className="max-h-96 overflow-auto rounded-lg border">
      <table className="w-full text-sm">
        <thead className="sticky top-0 bg-muted">
          <tr>
            <th scope="col" className="px-3 py-2 text-start font-medium">
              {messages.sample}
            </th>
            <th scope="col" className="px-3 py-2 text-end font-medium">
              <bdi>ΔE00</bdi>
            </th>
            <th scope="col" className="px-3 py-2 text-start font-medium">
              {messages.status}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((measurement) => (
            <tr key={measurement.row}>
              <th
                scope="row"
                className="px-3 py-2 text-start font-medium wrap-anywhere"
              >
                <bdi>
                  {measurement.sample ||
                    messages.sampleRow.replace(
                      "{row}",
                      number.format(measurement.row)
                    )}
                </bdi>
              </th>
              <td className="px-3 py-2 text-end whitespace-nowrap tabular-nums">
                <bdi>
                  {measurement.delta === null
                    ? "—"
                    : delta.format(measurement.delta)}
                </bdi>
              </td>
              <td className="px-3 py-2">
                {measurement.status ? (
                  <span className="flex items-center gap-1.5">
                    {measurement.status === "within" ? (
                      <Check
                        aria-hidden="true"
                        className="size-4 shrink-0 text-muted-foreground"
                      />
                    ) : (
                      <TriangleAlert
                        aria-hidden="true"
                        className="size-4 shrink-0 text-amber-700 dark:text-amber-400"
                      />
                    )}
                    {messages[measurement.status]}
                  </span>
                ) : (
                  "—"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
