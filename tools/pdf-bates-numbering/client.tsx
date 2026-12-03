import { useId, useRef, useState } from "react"

import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download, FileText } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import {
  BatesDocumentError,
  batesLabel,
  indexName,
  isNumberFormat,
  numberRanges,
  positions,
  rangeIndex,
} from "./batch"
import { BatesFileList } from "./file-list"

import type { Position } from "./batch"
import type { FileEntry } from "./file-list"
import type Messages from "./messages/en.json"

const fields = ["prefix", "suffix", "start", "digits"] as const

export default function PdfBatesNumbering({
  messages,
  language,
}: {
  messages: typeof Messages
  language: string
}) {
  const positionId = useId()
  const nextId = useRef(0)
  const [entries, setEntries] = useState<FileEntry[]>([])
  const [values, setValues] = useState({
    prefix: "BATES-",
    suffix: "",
    start: "1",
    digits: "6",
  })
  const [position, setPosition] = useState<Position>("bottomRight")
  const [exporting, setExporting] = useState(false)
  const [error, setError] = useState("")
  const number = new Intl.NumberFormat(language)
  const format = {
    prefix: values.prefix,
    suffix: values.suffix,
    start: values.start === "" ? NaN : Number(values.start),
    digits: Number(values.digits),
  }
  const formatValid = isNumberFormat(format)
  const batch = entries.flatMap((entry) =>
    entry.state === "ready"
      ? [{ name: entry.file.name, pages: entry.pages }]
      : []
  )
  const ready = entries.length > 0 && batch.length === entries.length
  const ranges = ready && formatValid ? numberRanges(batch, format) : null
  const fileCount = messages.fileCount.replace(
    "{count}",
    number.format(entries.length)
  )

  async function addFiles(files: File[]) {
    if (exporting) return
    setError("")
    const pending = files.map((file): FileEntry => ({
      id: nextId.current++,
      file,
      state: "reading",
    }))
    setEntries((current) => [...current, ...pending])
    for (const entry of pending) {
      let result: FileEntry
      try {
        const { countPages } = await import("./pdf")
        result = {
          ...entry,
          state: "ready",
          pages: await countPages(entry.file),
        }
      } catch {
        result = { ...entry, state: "error" }
      }
      setEntries((current) =>
        current.map((file) => (file.id === entry.id ? result : file))
      )
    }
  }

  async function example() {
    try {
      const { createExamples } = await import("./pdf")
      await addFiles(await createExamples())
    } catch {
      setError(messages.zipFailed)
    }
  }

  function move(id: number, direction: -1 | 1) {
    setError("")
    setEntries((current) => {
      const index = current.findIndex((entry) => entry.id === id)
      const destination = index + direction
      if (index < 0 || destination < 0 || destination >= current.length)
        return current
      const updated = [...current]
      const [entry] = updated.splice(index, 1)
      updated.splice(destination, 0, entry!)
      return updated
    })
  }

  async function download() {
    if (!ranges) return
    setExporting(true)
    setError("")
    try {
      const { createArchive } = await import("./pdf")
      const bytes = await createArchive(
        entries.map(({ file }) => file),
        ranges,
        format,
        position
      )
      downloadBlob(
        new Blob([new Uint8Array(bytes)], { type: "application/zip" }),
        "bates-numbered-pdfs.zip"
      )
    } catch (cause) {
      setError(
        cause instanceof BatesDocumentError
          ? messages.failed.replace("{name}", cause.filename)
          : messages.zipFailed
      )
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={entries.length > 0 ? fileCount : ""}
        accept="application/pdf,.pdf"
        formats="PDF"
        icon={FileText}
        labels={{
          chooseFile: messages.choose,
          changeFile: messages.add,
          dropHint: messages.drop,
        }}
        example={{ label: messages.example, onClick: () => void example() }}
        onFiles={(files) => void addFiles(files)}
      />
      {entries.length === 0 && error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {entries.length > 0 && (
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <BatesFileList
            files={entries}
            number={number}
            ranges={ranges}
            messages={messages}
            busy={exporting}
            move={move}
            remove={(id) => {
              setError("")
              setEntries((current) =>
                current.filter((entry) => entry.id !== id)
              )
            }}
          />
          <ToolPanelCard className="h-fit">
            <ToolPanelCardContent className="gap-4">
              <fieldset
                disabled={exporting}
                className="grid min-w-0 grid-cols-2 gap-3"
              >
                <legend className="mb-2 text-sm font-medium">
                  {messages.format}
                </legend>
                {fields.map((field) => {
                  const text = field === "prefix" || field === "suffix"
                  return (
                    <label
                      key={field}
                      className="grid content-start gap-1.5 text-sm"
                    >
                      {messages[field]}
                      <Input
                        type={text ? "text" : "number"}
                        min={
                          field === "start"
                            ? 0
                            : field === "digits"
                              ? 1
                              : undefined
                        }
                        max={field === "digits" ? 15 : undefined}
                        spellCheck={false}
                        dir="ltr"
                        value={values[field]}
                        onChange={(event) => {
                          const value = event.currentTarget.value
                          setError("")
                          setValues((current) => ({
                            ...current,
                            [field]: value,
                          }))
                        }}
                      />
                    </label>
                  )
                })}
                <div className="col-span-2 grid gap-1.5 text-sm">
                  <label htmlFor={positionId}>{messages.position}</label>
                  <select
                    id={positionId}
                    value={position}
                    onChange={(event) => {
                      setError("")
                      setPosition(event.currentTarget.value as Position)
                    }}
                    className="h-9 rounded-md border border-input bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {positions.map((value) => (
                      <option key={value} value={value}>
                        {messages[value]}
                      </option>
                    ))}
                  </select>
                </div>
              </fieldset>
              {formatValid ? (
                <div className="grid gap-1 rounded-lg bg-muted/60 px-3 py-2.5 text-sm">
                  <p className="text-xs text-muted-foreground">
                    {messages.preview}
                  </p>
                  <bdi className="font-mono break-all">
                    {batesLabel(format.start, format)}
                  </bdi>
                </div>
              ) : (
                <p role="status" className="text-sm text-destructive">
                  {messages.invalidOptions}
                </p>
              )}
              {ready && formatValid && !ranges && (
                <p role="status" className="text-sm text-destructive">
                  {messages.rangeTooLarge}
                </p>
              )}
              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}
              <Button
                className="h-auto min-h-11 whitespace-normal"
                disabled={!ranges || exporting}
                onClick={() => void download()}
              >
                <Download aria-hidden="true" className="size-4 shrink-0" />
                {exporting ? messages.working : messages.download}
              </Button>
              <Button
                variant="outline"
                className="h-auto min-h-10 whitespace-normal"
                disabled={!ranges || exporting}
                onClick={() => {
                  if (ranges)
                    downloadBlob(
                      new Blob([rangeIndex(ranges)], {
                        type: "text/csv;charset=utf-8",
                      }),
                      indexName
                    )
                }}
              >
                {messages.index}
              </Button>
              <p className="text-xs text-muted-foreground">
                {messages.zipHint}
              </p>
            </ToolPanelCardContent>
          </ToolPanelCard>
        </div>
      )}
    </div>
  )
}
