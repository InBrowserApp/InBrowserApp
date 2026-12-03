import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { BadgeCheck, Table2, MapPin, TriangleAlert } from "@workspace/ui/icons"
import { compareAssembly } from "./compare"
import type { AssemblyTable, InputKind } from "./compare"
import { exampleFiles } from "./example"
import type Messages from "./messages/en.json"

type Source = {
  name: string
  table: AssemblyTable
}

type ErrorKind = "badFile" | "badBom" | "badCpl"
type InputState = { source?: Source; loading?: boolean; error?: ErrorKind }
type Inputs = Record<InputKind, InputState>

export default function Client({
  messages: m,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const [inputs, setInputs] = useState<Inputs>({ BOM: {}, CPL: {} })
  const request = useRef({ BOM: 0, CPL: 0 })
  const { BOM, CPL } = inputs
  const report =
    BOM.source &&
    CPL.source &&
    compareAssembly(BOM.source.table, CPL.source.table)
  const format = new Intl.NumberFormat(lang)

  async function open(kind: InputKind, file: File) {
    const revision = ++request.current[kind]
    function update(next: (previous: InputState) => InputState) {
      if (request.current[kind] === revision) {
        setInputs((previous) => ({ ...previous, [kind]: next(previous[kind]) }))
      }
    }

    update(({ source }) => ({ source, loading: true }))
    try {
      const { readAssemblyFile } = await import("./read")
      const source = await readAssemblyFile(file, kind)
      if (source) update(() => ({ source }))
      else
        update(({ source }) => ({
          source,
          error: kind === "BOM" ? "badBom" : "badCpl",
        }))
    } catch {
      update(({ source }) => ({ source, error: "badFile" }))
    }
  }

  function sample() {
    const files = exampleFiles()
    void open("BOM", files.BOM)
    void open("CPL", files.CPL)
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="grid min-w-0 gap-3 md:grid-cols-2">
        {(["BOM", "CPL"] as const).map((kind) => {
          const state = inputs[kind]
          const isBom = kind === "BOM"
          return (
            <div key={kind} className="min-w-0 space-y-2">
              <FileDropPicker
                name={state.source?.name ?? ""}
                compactName
                accept={isBom ? ".csv,.tsv,.xlsx" : ".csv,.tsv,.xlsx,.pos,.txt"}
                formats={isBom ? "CSV · TSV · XLSX" : "CSV · TSV · XLSX · POS"}
                icon={isBom ? Table2 : MapPin}
                labels={{
                  chooseFile: isBom ? m.openBom : m.openCpl,
                  changeFile: isBom ? m.openBom : m.openCpl,
                  dropHint: isBom ? m.bomHint : m.cplHint,
                }}
                onFile={(file) => void open(kind, file)}
              />
              {state.loading && (
                <p className="px-1 text-sm text-muted-foreground" role="status">
                  {m.reading}
                </p>
              )}
              {state.error && (
                <p className="px-1 text-sm text-destructive" role="alert">
                  {m[state.error]}
                  {state.source ? ` ${m.previous}` : ""}
                </p>
              )}
            </div>
          )
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">{m.privacy}</p>
        {!BOM.source && !CPL.source && (
          <Button type="button" variant="outline" size="sm" onClick={sample}>
            {m.sample}
          </Button>
        )}
      </div>
      {report && (
        <section className="min-w-0 rounded-xl border bg-card">
          <header className="border-b px-4 py-3">
            <h2 className="flex items-center gap-2 font-heading text-base font-semibold">
              {report.findings.length > 0 && (
                <TriangleAlert
                  className="size-4 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
              )}
              {m.report}
            </h2>
          </header>
          <dl className="grid grid-cols-2 divide-y sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {(
              [
                [m.bomCount, report.bom],
                [m.cplCount, report.cpl],
                [m.matched, report.matched],
                [m.issueCount, report.findings.length],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="flex min-w-0 flex-col gap-1 p-4">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="font-mono text-lg tabular-nums">
                  {format.format(value)}
                </dd>
              </div>
            ))}
          </dl>
          {!report.findings.length ? (
            report.matched > 0 && (
              <p
                role="status"
                className="flex items-center gap-2 border-t p-4 text-sm"
              >
                <BadgeCheck
                  className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                {m.clean}
              </p>
            )
          ) : (
            <div className="max-h-96 overflow-auto border-t">
              <table className="w-full min-w-0 table-fixed text-start text-sm sm:table-auto">
                <colgroup>
                  <col className="max-sm:w-[31%]" />
                  <col />
                  <col className="max-sm:w-[14%]" />
                  <col className="max-sm:w-[17%]" />
                </colgroup>
                <thead className="sticky top-0 bg-muted text-xs text-muted-foreground">
                  <tr>
                    <th className="px-2 py-2 text-start font-medium wrap-anywhere sm:px-3">
                      {m.reference}
                    </th>
                    <th className="px-2 py-2 text-start font-medium wrap-anywhere sm:px-3">
                      {m.finding}
                    </th>
                    <th className="px-2 py-2 text-start font-medium wrap-anywhere sm:px-3">
                      {m.source}
                    </th>
                    <th className="px-2 py-2 text-start font-medium wrap-anywhere sm:px-3">
                      {m.rows}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {report.findings.map(({ kind, file, ref, rows }, index) => (
                    <tr key={index} className="align-top">
                      <td className="px-2 py-2 font-mono wrap-anywhere sm:px-3">
                        <bdi>{ref || "—"}</bdi>
                      </td>
                      <td className="px-2 py-2 wrap-anywhere sm:px-3">
                        {m[kind]}
                      </td>
                      <td className="px-2 py-2 sm:px-3">
                        <bdi>{file}</bdi>
                      </td>
                      <td className="px-2 py-2 font-mono wrap-anywhere sm:px-3">
                        <bdi>
                          {rows.map((row) => format.format(row)).join(", ")}
                        </bdi>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  )
}
