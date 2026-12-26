import { useId, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/ui/table"
import { Eraser, Table2 } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import type english from "./messages/en.json"
import type { Result } from "./convert"
import { example } from "./example"
export type Messages = typeof english

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result>()
  const [gps, setGPS] = useState(false)
  const { run, cancel } = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function open(file?: File) {
    setName(file?.name ?? "")
    setResult(undefined)
    setGPS(false)
    if (!file) return cancel()
    run(file, setResult, () => setResult("invalid"))
  }
  const data = typeof result === "object" ? result : undefined
  const output = gps ? data?.gps : data?.basic
  const number = new Intl.NumberFormat(lang)
  const filename = fitDownloadName(
    (name.replace(/\.fit$/i, "") || "activity") + ".csv"
  )
  return (
    <section className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <FileDropPicker
        labels={m}
        onFile={open}
        compactName
        name={name}
        icon={Table2}
        accept=".fit"
        formats="FIT · 8 MiB"
        example={{
          label: m.example,
          onClick: () =>
            open(
              new File(
                [Uint8Array.from(atob(example), (c) => c.charCodeAt(0))],
                "ride.fit"
              )
            ),
        }}
      />
      {name && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {!result ? (
            <p role="status" className="flex items-center gap-2 text-sm">
              <Spinner aria-hidden="true" />
              {m.loading}
            </p>
          ) : typeof result === "string" ? (
            <p role="alert" className="text-sm text-destructive">
              {m[result]}
            </p>
          ) : result.gps ? (
            <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={gps}
                onChange={(e) => setGPS(e.target.checked)}
                className="size-4 shrink-0 accent-primary"
              />
              {m.includeGps}
            </label>
          ) : (
            <p className="text-sm text-muted-foreground">{m.noGps}</p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="ghost" onClick={() => open()}>
              <Eraser />
              {m.clear}
            </Button>
            {output?.columns.some((k) => k !== "row" && k !== "part") && (
              <DocumentDownload
                file={output.file}
                filename={filename}
                label={m.download}
              />
            )}
          </div>
        </div>
      )}
      {data && output && (
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-semibold" id={id}>
              {m.preview}
            </h2>
            <p role="status" className="text-sm text-muted-foreground">
              {m.previewCount
                .replace("{shown}", number.format(data.preview.length))
                .replace("{total}", number.format(data.count))}
            </p>
          </div>
          <div
            role="region"
            aria-labelledby={id}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling of the table.
            tabIndex={0}
            className="min-w-0 overflow-x-auto rounded-lg border bg-card focus-visible:ring-2 focus-visible:ring-ring"
          >
            <table className="w-full text-sm" aria-labelledby={id}>
              <TableHeader>
                <TableRow>
                  {output.columns.map((k) => (
                    <TableHead className="text-start" scope="col" key={k}>
                      {m[k]}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.preview.map((row, i) => (
                  <TableRow key={i}>
                    {output.columns.map((k) => (
                      <TableCell key={k} className="tabular-nums">
                        <bdi dir="ltr">{row[k]}</bdi>
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </table>
          </div>
        </>
      )}
    </section>
  )
}
