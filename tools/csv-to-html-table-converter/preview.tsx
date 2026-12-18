import { previewRows, scope, type Options } from "./core/htable"

export function Preview({
  records,
  options,
  label,
}: {
  records: string[][]
  options: Options
  label: string
}) {
  function row(cells: string[], r: number) {
    return (
      <tr key={r}>
        {cells.map((text, c) => {
          const header = scope(r, c, options)
          const Cell = header ? "th" : "td"
          return (
            <Cell
              key={c}
              scope={header}
              className="max-w-64 border px-3 py-2 text-start align-top [overflow-wrap:anywhere] whitespace-pre-line [&:is(th)]:bg-muted"
            >
              {text}
            </Cell>
          )
        })}
      </tr>
    )
  }
  return (
    <div
      role="region"
      aria-label={label}
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard users need to scroll wide tables.
      tabIndex={0}
      className="max-h-96 overflow-auto rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
    >
      <table dir="ltr" className="w-max min-w-full border-collapse text-sm">
        {options.caption && (
          <caption dir="auto" className="max-w-72 pb-2 text-start font-medium">
            {options.caption}
          </caption>
        )}
        {options.columnHeaders && <thead>{row(records[0]!, 0)}</thead>}
        <tbody>
          {records
            .slice(0, previewRows)
            .map((cells, r) =>
              options.columnHeaders && r === 0 ? null : row(cells, r)
            )}
        </tbody>
      </table>
    </div>
  )
}
