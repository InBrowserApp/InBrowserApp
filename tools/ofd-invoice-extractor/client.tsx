import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, FileText } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { InvoiceDetails } from "./core/extract"
import type English from "./messages/en.json"

type State = { file: File } & (
  | { kind: "reading" | "invalid" | "unsupported" }
  | { kind: "ready"; details: InvoiceDetails }
)

export default function Client({ messages: m }: { messages: typeof English }) {
  const [state, setState] = useState<State>()
  const selection = useRef(0)

  async function select(file: File) {
    const current = ++selection.current
    setState({ file, kind: "reading" })
    let result: State
    try {
      const { extractInvoiceDetails } = await import("./core/extract")
      const details = await extractInvoiceDetails(file)
      result = { file, kind: "ready", details }
    } catch (error) {
      const kind =
        error instanceof Error && error.message === "unsupported"
          ? "unsupported"
          : "invalid"
      result = { file, kind }
    }
    if (current === selection.current) setState(result)
  }

  const reading = state?.kind === "reading"
  const ready = state?.kind === "ready" ? state : undefined
  const rows = Object.entries(ready?.details ?? {}).map(([key, value]) => ({
    key,
    label: m[key as keyof InvoiceDetails],
    value,
  }))

  return (
    <div className="min-w-0 space-y-4">
      <FileDropPicker
        name={state?.file.name ?? ""}
        compactName
        accept=".ofd"
        formats=".ofd"
        icon={FileText}
        labels={{
          chooseFile: m.chooseFile,
          changeFile: m.changeFile,
          dropHint: m.dropHint,
        }}
        onFile={(file) => void select(file)}
      />
      <div
        role="status"
        className={
          reading
            ? "flex items-center gap-2 text-sm text-muted-foreground"
            : "sr-only"
        }
      >
        {reading && (
          <>
            <Spinner aria-hidden="true" />
            {m.reading}
          </>
        )}
        {ready && m.results}
      </div>
      {(state?.kind === "invalid" || state?.kind === "unsupported") && (
        <Alert variant="destructive">
          <AlertDescription>{m[state.kind]}</AlertDescription>
        </Alert>
      )}
      {ready && (
        <section
          aria-labelledby="ofd-invoice-results"
          className="min-w-0 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="ofd-invoice-results" className="text-lg font-semibold">
              {m.results}
            </h2>
            <div className="flex flex-wrap gap-2">
              <ToolCopyButton
                value={rows
                  .map(
                    ({ label, value }) =>
                      `${label}: ${value.replace(/[\t\r\n]+/g, " ")}`
                  )
                  .join("\n")}
                copyLabel={m.copyDetails}
                copiedLabel={m.copied}
                failedLabel={m.copyFailed}
                size="default"
                className="min-h-11 whitespace-normal"
              />
              <Button
                type="button"
                className="min-h-11"
                onClick={() =>
                  downloadBlob(
                    new Blob([JSON.stringify(ready.details, null, 2) + "\n"], {
                      type: "application/json",
                    }),
                    ready.file.name.replace(/\.ofd$/i, "") + ".json"
                  )
                }
              >
                <Download data-icon="inline-start" aria-hidden="true" />
                {m.downloadJson}
              </Button>
            </div>
          </div>
          <dl className="divide-y rounded-xl border bg-card">
            {rows.map(({ key, label, value }) => (
              <div
                key={key}
                className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-4"
              >
                <dt className="text-sm font-medium text-muted-foreground">
                  {label}
                </dt>
                <dd className="text-start text-sm wrap-anywhere">
                  <bdi
                    dir={
                      key === "buyerName" || key === "sellerName"
                        ? "auto"
                        : "ltr"
                    }
                  >
                    {value}
                  </bdi>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  )
}
