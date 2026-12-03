import { Button } from "@workspace/ui/components/ui/button"
import { Download, Pencil, Table2, Undo2, X } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { cn } from "@workspace/ui/lib/utils"
import { coordinateText, toCsv, type Point } from "../core/digitizer"
import type Messages from "../messages/en.json"

type Props = {
  points: readonly (Point | null)[]
  messages: typeof Messages
  error: string
  highlighted: number | null
  onHighlight: (index: number | null) => void
  onRemove: (index: number) => void
  onEditCalibration: () => void
}

export function PointsPanel({
  points,
  messages: m,
  error,
  highlighted,
  onHighlight,
  onRemove,
  onEditCalibration,
}: Props) {
  const count = points.length
  const exportable =
    count > 0 && points.every((point) => point !== null) ? points : null
  const clearHighlight = () => onHighlight(null)

  return (
    <section className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-heading text-base font-semibold">
          <Table2
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground"
          />
          {m.dataPoints}
        </h2>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onEditCalibration}
        >
          <Pencil aria-hidden="true" />
          {m.editCalibration}
        </Button>
      </div>
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {m.pointCount.replace("{count}", String(count))}
      </p>
      {error && (
        <p role="status" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {count > 0 ? (
        <div className="max-h-72 overflow-auto rounded-lg border">
          <table
            dir="ltr"
            aria-label={m.dataPoints}
            className="w-full text-right text-sm tabular-nums"
          >
            <thead className="sticky top-0 z-10 bg-muted text-xs text-muted-foreground">
              <tr>
                <th scope="col" className="p-2 text-left font-medium">
                  #
                </th>
                <th scope="col" className="p-2 font-medium">
                  X
                </th>
                <th scope="col" className="p-2 font-medium">
                  Y
                </th>
                <td className="w-7" />
              </tr>
            </thead>
            <tbody className="divide-y">
              {points.map((point, index) => (
                <tr
                  key={index}
                  className={cn(
                    "focus-within:bg-muted/50 hover:bg-muted/50",
                    highlighted === index && "bg-muted/50"
                  )}
                  onPointerEnter={() => onHighlight(index)}
                  onPointerLeave={clearHighlight}
                  onFocus={() => onHighlight(index)}
                  onBlur={clearHighlight}
                >
                  <th
                    scope="row"
                    className="p-2 text-left text-xs font-medium text-muted-foreground"
                  >
                    {index + 1}
                  </th>
                  <td
                    className="p-2 font-mono text-xs"
                    title={point ? String(point.x) : undefined}
                  >
                    {point ? coordinateText(point.x) : "—"}
                  </td>
                  <td
                    className="p-2 font-mono text-xs"
                    title={point ? String(point.y) : undefined}
                  >
                    {point ? coordinateText(point.y) : "—"}
                  </td>
                  <td className="pe-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={m.removePoint.replace(
                        "{number}",
                        String(index + 1)
                      )}
                      onClick={() => onRemove(index)}
                    >
                      <X aria-hidden="true" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="grid min-h-28 place-items-center rounded-lg border border-dashed px-4 text-center text-sm text-muted-foreground">
          {m.emptyPoints}
        </p>
      )}
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          title={m.undo}
          aria-label={m.undo}
          disabled={count === 0}
          onClick={() => onRemove(count - 1)}
        >
          <Undo2 aria-hidden="true" />
        </Button>
        <Button
          type="button"
          size="lg"
          className="h-auto min-h-9 min-w-0 flex-1 whitespace-normal"
          disabled={!exportable}
          onClick={() => {
            if (!exportable) return
            downloadBlob(
              new Blob([toCsv(exportable)], { type: "text/csv;charset=utf-8" }),
              "plot-data.csv"
            )
          }}
        >
          <Download aria-hidden="true" />
          {m.downloadCsv}
        </Button>
      </div>
    </section>
  )
}
