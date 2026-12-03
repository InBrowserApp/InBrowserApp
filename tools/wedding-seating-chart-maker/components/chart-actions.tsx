import { Button } from "@workspace/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import {
  Check,
  ChevronDown,
  Download,
  List,
  Printer,
  TriangleAlert,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { format } from "../model"
import type { Chart, Messages, TableWithGuests } from "../model"
import { checkInCsv, openPrintDocument, printDocument } from "../reports"

type ReportProps = {
  chart: Chart
  tables: TableWithGuests[]
  tableNames: Map<string, string>
  messages: Messages
  language: string
}

export function ExportMenu(report: ReportProps) {
  const { chart, messages, language, tableNames } = report
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          disabled={!chart.guests.length && !chart.tables.length}
        >
          <Download aria-hidden="true" className="size-4" />
          {messages.exports}
          <ChevronDown aria-hidden="true" className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          disabled={!chart.guests.length}
          onSelect={() => {
            const csv = checkInCsv(chart, tableNames, messages, language)
            downloadBlob(
              new Blob([csv], { type: "text/csv;charset=utf-8" }),
              "check-in-list.csv"
            )
          }}
        >
          <Download aria-hidden="true" />
          {messages.exportCsv}
        </DropdownMenuItem>
        <DropdownMenuItem
          disabled={!chart.guests.length}
          onSelect={() => openPrintDocument(printDocument("list", report))}
        >
          <List aria-hidden="true" />
          {messages.printList}
        </DropdownMenuItem>
        <DropdownMenuItem
          disabled={!chart.tables.length}
          onSelect={() => openPrintDocument(printDocument("layout", report))}
        >
          <Printer aria-hidden="true" />
          {messages.printLayout}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

type CheckProps = {
  unassigned: number
  overCapacity: TableWithGuests[]
  hasGuests: boolean
  messages: Messages
  number: Intl.NumberFormat
  tableNames: Map<string, string>
  onShowUnassigned: () => void
  onEditTable: (id: string) => void
}

export function SeatingCheck({
  unassigned,
  overCapacity,
  hasGuests,
  messages,
  number,
  tableNames,
  onShowUnassigned,
  onEditTable,
}: CheckProps) {
  const hasIssues = unassigned > 0 || overCapacity.length > 0
  return (
    <section
      className="min-w-0 rounded-xl border bg-card p-4"
      aria-labelledby="seating-check"
    >
      <h2
        id="seating-check"
        className="flex items-center gap-2 font-heading text-base font-semibold"
      >
        {hasIssues ? (
          <TriangleAlert
            aria-hidden="true"
            className="size-4 text-amber-700 dark:text-amber-300"
          />
        ) : (
          <Check aria-hidden="true" className="size-4 text-muted-foreground" />
        )}
        {messages.review}
      </h2>
      {hasIssues ? (
        <div className="mt-2 flex flex-wrap items-start gap-x-5 gap-y-2 text-sm">
          {unassigned > 0 && (
            <button
              type="button"
              className="text-start font-medium underline decoration-muted-foreground underline-offset-4"
              onClick={onShowUnassigned}
            >
              {format(messages.unassignedCount, {
                count: number.format(unassigned),
              })}
            </button>
          )}
          {overCapacity.length > 0 && (
            <div className="min-w-0">
              <p className="font-medium">
                {format(messages.overCapacityCount, {
                  count: number.format(overCapacity.length),
                })}
              </p>
              <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                {overCapacity.map((table) => (
                  <li key={table.id} className="min-w-0">
                    <button
                      type="button"
                      className="text-start break-words text-muted-foreground underline underline-offset-4"
                      onClick={() => onEditTable(table.id)}
                    >
                      {tableNames.get(table.id)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <p className="mt-1 text-sm text-muted-foreground">
          {hasGuests ? messages.ready : messages.reviewEmpty}
        </p>
      )}
    </section>
  )
}
