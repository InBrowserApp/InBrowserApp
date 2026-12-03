import { useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Upload } from "@workspace/ui/icons"
import type { ReactNode } from "react"
import type { Mode, XSpacing } from "./data"
import type English from "./messages/en.json"

export type Messages = typeof English
export type Dataset = {
  text: string
  header: boolean | null
  spacing: XSpacing
}
export type ChartLabels = {
  title: string
  xLabel: string
  xUnit: string
  yLabel: string
  yUnit: string
}

export const selectClass =
  "h-10 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-2 focus-visible:outline-ring sm:h-9"

export function Field({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <label className="grid min-w-0 items-start gap-1.5 text-sm font-medium">
      <span>{label}</span>
      {children}
    </label>
  )
}

export function DataEditor({
  messages: m,
  mode,
  draft,
  onMode,
  onChange,
  onImport,
  onExample,
  message,
  hasHeader,
}: {
  messages: Messages
  mode: Mode
  draft: Dataset
  onMode: (mode: Mode) => void
  onChange: (patch: Partial<Dataset>) => void
  onImport: (file: File) => void
  onExample: () => void
  message: string | null
  hasHeader: boolean
}) {
  const fileInput = useRef<HTMLInputElement>(null)

  return (
    <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
      <h2 className="font-semibold">{m.data}</h2>
      <Field label={m.inputFormat}>
        <select
          className={selectClass}
          value={mode}
          onChange={(event) => onMode(event.currentTarget.value as Mode)}
        >
          <option value="replicates">{m.replicates}</option>
          <option value="summary">{m.summary}</option>
        </select>
      </Field>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {mode === "replicates" ? m.replicateHint : m.summaryHint}
      </p>
      <input
        ref={fileInput}
        type="file"
        className="hidden"
        accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain"
        onChange={(event) => {
          const file = event.currentTarget.files?.[0]
          if (file) onImport(file)
          event.currentTarget.value = ""
        }}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          className="min-h-10 sm:min-h-8"
          variant="outline"
          onClick={() => fileInput.current?.click()}
        >
          <Upload aria-hidden="true" />
          {m.import}
        </Button>
        {!draft.text.trim() && (
          <Button
            type="button"
            className="min-h-10 sm:min-h-8"
            variant="ghost"
            onClick={onExample}
          >
            {m.example}
          </Button>
        )}
      </div>
      <Field label={m.source}>
        <Textarea
          dir="ltr"
          value={draft.text}
          spellCheck={false}
          wrap="off"
          aria-invalid={Boolean(message) || undefined}
          className="field-sizing-fixed h-40 min-h-32 resize-y font-mono leading-relaxed sm:h-48"
          onChange={(event) => onChange({ text: event.currentTarget.value })}
          onDragOver={(event) => {
            if (event.dataTransfer.types.includes("Files"))
              event.preventDefault()
          }}
          onDrop={(event) => {
            const file = event.dataTransfer.files[0]
            if (file) {
              event.preventDefault()
              onImport(file)
            }
          }}
        />
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={hasHeader}
          onChange={(event) =>
            onChange({ header: event.currentTarget.checked })
          }
        />
        {m.header}
      </label>
      {message && (
        <p role="status" className="text-sm text-destructive">
          {message}
        </p>
      )}
    </section>
  )
}

export function LabelsEditor({
  messages: m,
  labels,
  onChange,
}: {
  messages: Messages
  labels: ChartLabels
  onChange: (patch: Partial<ChartLabels>) => void
}) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="col-span-2">
        <Field label={m.title}>
          <Input
            className="h-10 sm:h-9"
            value={labels.title}
            onChange={(event) => onChange({ title: event.currentTarget.value })}
          />
        </Field>
      </div>
      {(["xLabel", "xUnit", "yLabel", "yUnit"] as const).map((name) => (
        <Field key={name} label={m[name]}>
          <Input
            className="h-10 sm:h-9"
            value={labels[name]}
            onChange={(event) =>
              onChange({ [name]: event.currentTarget.value })
            }
          />
        </Field>
      ))}
    </div>
  )
}
