import type { formColumns } from "./core/workbook"
import type { Messages, WorkbookRow } from "./types"

export function WorkbookPreview({
  rows,
  columns,
  messages: m,
  format,
}: {
  rows: WorkbookRow[]
  columns: ReturnType<typeof formColumns>
  messages: Messages
  format: Intl.NumberFormat
}) {
  const shownRows = rows.slice(0, 30)
  const shownFields = columns.fields.slice(0, 20)
  const limited =
    shownRows.length < rows.length || shownFields.length < columns.fields.length

  return (
    <div className="flex min-w-0 flex-col gap-2">
      {limited && (
        <p className="text-sm text-muted-foreground">
          {m.previewLimit
            .replace("{rows}", format.format(shownRows.length))
            .replace("{fields}", format.format(shownFields.length))}
        </p>
      )}
      <div
        className="max-h-96 overflow-auto rounded-md border focus-visible:outline-2 focus-visible:outline-ring"
        role="region"
        aria-label={m.preview}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Scroll the preview with the keyboard.
        tabIndex={0}
      >
        <table className="w-full border-separate border-spacing-0 text-sm">
          <thead className="sticky top-0 bg-muted">
            <tr>
              {[columns.source, ...shownFields].map((field) => (
                <th
                  key={field}
                  scope="col"
                  className="max-w-60 min-w-32 border-e p-3 text-start wrap-anywhere last:border-e-0"
                >
                  <bdi>{field}</bdi>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shownRows.map((row) => (
              <tr className="even:bg-muted/30" key={row.id}>
                <th
                  scope="row"
                  className="max-w-60 min-w-36 border-e border-t p-3 text-start font-medium wrap-anywhere"
                >
                  <bdi>{row.name}</bdi>
                </th>
                {shownFields.map((field) => {
                  const value = row.fields.get(field)
                  const text =
                    typeof value === "boolean"
                      ? value
                        ? m.checked
                        : m.unchecked
                      : value
                  return (
                    <td
                      key={field}
                      className="max-w-60 min-w-32 border-e border-t p-3 align-top wrap-anywhere whitespace-pre-wrap last:border-e-0"
                    >
                      <bdi>{text}</bdi>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
