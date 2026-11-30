import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/ui/dialog"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Upload } from "@workspace/ui/icons"
import { importTable, type InputFormat, type Table } from "./core/table"
import type { Messages } from "./client"

const formats = {
  markdown: "markdown",
  csv: "csv",
  tsv: "spreadsheet",
} as const

type ImportError = "emptyImport" | "invalidMarkdown" | "invalidDelimited"

export function ImportDialog({
  messages,
  onImport,
}: Readonly<{ messages: Messages; onImport: (table: Table) => void }>) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [format, setFormat] = useState<InputFormat>("markdown")
  const [source, setSource] = useState("")
  const [error, setError] = useState<ImportError>()

  function loadTable() {
    const result = importTable(source, format)
    if (result.error) {
      setError(result.error)
      return
    }

    onImport(result.table)
    setSource("")
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Upload data-icon="inline-start" aria-hidden="true" />
          {messages.import}
        </Button>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto"
      >
        <DialogHeader>
          <DialogTitle>{messages.import}</DialogTitle>
          <DialogDescription>{messages.importHelp}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <label htmlFor={`${id}-format`} className="text-sm font-medium">
            {messages.format}
          </label>
          <select
            id={`${id}-format`}
            className="h-9 rounded-lg border border-input bg-background px-2 text-sm"
            value={format}
            onChange={(event) => {
              setFormat(event.target.value as InputFormat)
              setError(undefined)
            }}
          >
            {Object.entries(formats).map(([value, label]) => (
              <option key={value} value={value}>
                {messages[label]}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-2">
          <label htmlFor={`${id}-source`} className="text-sm font-medium">
            {messages.source}
          </label>
          <Textarea
            id={`${id}-source`}
            dir="ltr"
            className="[field-sizing:fixed] resize-y font-mono"
            rows={6}
            wrap="off"
            spellCheck={false}
            value={source}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            onChange={(event) => {
              setSource(event.target.value)
              setError(undefined)
            }}
          />
          {error ? (
            <p
              id={`${id}-error`}
              role="alert"
              className="text-sm text-destructive"
            >
              {messages[error]}
            </p>
          ) : null}
        </div>
        <DialogFooter showCloseButton closeLabel={messages.cancel}>
          <Button type="button" onClick={loadTable}>
            {messages.load}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
