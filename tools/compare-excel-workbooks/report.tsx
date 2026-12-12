import { useMemo, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { changes, type Difference, type Cell } from "./core/compare"
import type { Messages } from "./types"

const pageSize = 50
const selectClass =
  "min-w-0 max-w-full rounded-md border border-input bg-background px-3 text-sm min-h-11 sm:min-h-9"

function CellValue({ cell, missing }: { cell?: Cell; missing: string }) {
  if (!cell) return <span className="text-muted-foreground">—</span>
  return (
    <div className="grid gap-1 wrap-anywhere whitespace-pre-wrap">
      {cell.formula && <code dir="ltr">{cell.formula}</code>}
      {cell.value ? (
        <bdi>{cell.value}</bdi>
      ) : (
        <span className="text-xs text-muted-foreground">{missing}</span>
      )}
    </div>
  )
}

export function Report({
  differences,
  csv,
  lang,
  messages: m,
}: {
  csv: Blob
  differences: Difference[]
  lang: string
  messages: Messages
}) {
  const [sheet, setSheet] = useState("")
  const [kind, setKind] = useState("")
  const [page, setPage] = useState(0)
  const number = new Intl.NumberFormat(lang)
  const { sheets, stats } = useMemo(() => {
    const names = new Set<string>()
    let cells = 0
    let formulas = 0
    for (const row of differences) {
      names.add(row.sheet)
      if (row.address) cells++
      if (row.kind === "formula") formulas++
    }
    return {
      sheets: [...names],
      stats: [
        [m.cellChanges, cells],
        [m.formulaChanges, formulas],
        [m.sheetChanges, differences.length - cells],
      ] as const,
    }
  }, [differences, m])
  const filtered = useMemo(
    () =>
      !sheet && !kind
        ? differences
        : differences.filter(
            (row) =>
              (!sheet || sheet === row.sheet) && (!kind || kind === row.kind)
          ),
    [differences, sheet, kind]
  )
  const pages = Math.ceil(filtered.length / pageSize)
  return (
    <ToolPanelCard className="min-w-0">
      <ToolPanelCardContent className="gap-4">
        <dl
          className="grid grid-cols-3 gap-2 max-[360px]:grid-cols-1"
          aria-live="polite"
        >
          {stats.map(([label, count]) => (
            <div
              key={label}
              className="flex min-w-0 flex-col justify-between gap-1 rounded-lg border bg-muted/30 p-2 max-[360px]:flex-row max-[360px]:items-center sm:p-3"
            >
              <dt className="text-xs wrap-anywhere text-muted-foreground">
                {label}
              </dt>
              <dd className="text-lg font-semibold tabular-nums">
                {number.format(count)}
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-col flex-wrap gap-2 sm:flex-row">
          <select
            className={selectClass}
            value={sheet}
            aria-label={m.sheet}
            onChange={(event) => {
              setSheet(event.currentTarget.value)
              setPage(0)
            }}
          >
            <option value="">{m.allSheets}</option>
            {sheets.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          <select
            className={selectClass}
            value={kind}
            aria-label={m.kind}
            onChange={(event) => {
              setKind(event.currentTarget.value)
              setPage(0)
            }}
          >
            <option value="">{m.allChanges}</option>
            {changes.map((change) => (
              <option key={change} value={change}>
                {m[change]}
              </option>
            ))}
          </select>
          <Button
            onClick={() => downloadBlob(csv, "workbook-differences.csv")}
            className="h-auto min-h-11 whitespace-normal sm:ms-auto sm:min-h-9"
          >
            <Download aria-hidden="true" />
            {m.download}
          </Button>
        </div>
        {filtered.length ? (
          <div className="min-w-0 rounded-lg border">
            <table
              className="w-full text-sm max-sm:block sm:table-fixed"
              aria-label={m.allChanges}
            >
              <thead className="bg-muted/50 max-sm:sr-only">
                <tr>
                  {(
                    ["sheet", "address", "kind", "before", "after"] as const
                  ).map((key) => (
                    <th
                      scope="col"
                      key={key}
                      className="px-3 py-2 text-start font-medium wrap-anywhere"
                    >
                      {m[key]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="max-sm:block">
                {filtered
                  .slice(page * pageSize, (page + 1) * pageSize)
                  .map((row) => (
                    <tr
                      key={row.sheet + "!" + (row.address ?? "")}
                      className="border-t align-top wrap-anywhere max-sm:grid max-sm:grid-cols-2 max-sm:gap-2 max-sm:p-3 max-sm:first:border-t-0 sm:[&_td]:px-3 sm:[&_td]:py-2"
                    >
                      <td className="font-medium sm:font-normal">
                        <bdi>{row.sheet}</bdi>
                      </td>
                      <td className="max-sm:text-end">
                        <bdi dir="ltr">{row.address ?? "—"}</bdi>
                      </td>
                      <td className="max-sm:col-span-2 max-sm:text-muted-foreground">
                        {m[row.kind]}
                      </td>
                      {(["before", "after"] as const).map((side) => (
                        <td
                          key={side}
                          className={!row.address ? "max-sm:hidden" : undefined}
                        >
                          <span className="block text-xs text-muted-foreground sm:hidden">
                            {m[side]}
                          </span>
                          <CellValue cell={row[side]} missing={m.noValue} />
                        </td>
                      ))}
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {m.empty}
          </p>
        )}
        {pages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              variant="outline"
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              {m.previous}
            </Button>
            <span role="status" className="text-sm">
              {m.page
                .replace("{page}", number.format(page + 1))
                .replace("{total}", number.format(pages))}
            </span>
            <Button
              variant="outline"
              disabled={page === pages - 1}
              onClick={() => setPage(page + 1)}
            >
              {m.next}
            </Button>
          </div>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
