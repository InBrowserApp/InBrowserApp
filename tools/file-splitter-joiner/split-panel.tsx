import { useEffect, useId, useRef, useState } from "react"

import { createZip } from "@workspace/archive/write-zip"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import {
  Field,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/ui/field"
import { Input } from "@workspace/ui/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import { FileArchive, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import {
  makePart,
  parsePartSize,
  planSplit,
  SIZE_UNITS,
  type SizeUnit,
} from "./core/parts"
import type { PanelProps } from "./messages"
import { PartsList } from "./parts-list"

// Bound eager ZIP entry preparation for very small part sizes.
const MAX_ZIP_ENTRIES = 65_535
type Job = "idle" | "error" | { progress: number }

export function SplitPanel({ lang, messages }: PanelProps) {
  const fieldsId = useId()
  const active = useRef<AbortController>(null)
  const zipButton = useRef<HTMLButtonElement>(null)
  const [source, setSource] = useState<File | null>(null)
  const [value, setValue] = useState("25")
  const [unit, setUnit] = useState<SizeUnit>("MiB")
  const [job, setJob] = useState<Job>("idle")
  const working = typeof job === "object"
  const bytes = parsePartSize(value, unit)
  const plan = source && bytes !== null ? planSplit(source, bytes) : null
  const canZip = plan !== null && plan.count <= MAX_ZIP_ENTRIES
  const count = new Intl.NumberFormat(lang).format

  useEffect(() => () => active.current?.abort(), [])

  function cancelZip() {
    active.current?.abort()
    active.current = null
    setJob("idle")
  }

  async function zipParts() {
    if (!canZip || active.current) return
    const request = new AbortController()
    active.current = request
    setJob({ progress: 0 })
    let previousPercent = 0
    try {
      const entries = Array.from({ length: plan.count }, (_, index) => {
        const file = makePart(plan, index)
        return { path: file.name, file }
      })
      const blob = await createZip(
        entries,
        0,
        request.signal,
        ({ percent }) => {
          if (active.current !== request || previousPercent === percent) return
          previousPercent = percent
          setJob({ progress: percent })
        }
      )
      request.signal.throwIfAborted()
      downloadBlob(blob, `${plan.name}.parts.zip`)
      setJob("idle")
    } catch {
      if (!request.signal.aborted) setJob("error")
    } finally {
      if (active.current === request) active.current = null
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={source?.name ?? ""}
        accept=""
        formats={messages.anyType}
        labels={{
          chooseFile: messages.chooseFile,
          changeFile: messages.replaceFile,
          dropHint: messages.dropHint,
        }}
        onFile={(file) => {
          cancelZip()
          setSource(file)
        }}
      />
      {source && (
        <Card>
          <CardContent className="grid items-start gap-3 sm:grid-cols-[minmax(0,18rem)_7rem]">
            <Field data-invalid={bytes === null || undefined}>
              <FieldLabel htmlFor={`${fieldsId}-size`}>
                {messages.partSize}
              </FieldLabel>
              <Input
                id={`${fieldsId}-size`}
                type="number"
                step="any"
                min={0}
                inputMode="decimal"
                dir="ltr"
                value={value}
                disabled={working}
                aria-invalid={bytes === null || undefined}
                aria-describedby={
                  bytes === null ? `${fieldsId}-error` : undefined
                }
                className="min-h-11 sm:min-h-0"
                onChange={(event) => {
                  setValue(event.currentTarget.value)
                  setJob("idle")
                }}
              />
              {bytes === null && (
                <FieldError id={`${fieldsId}-error`}>
                  {messages.invalidSize}
                </FieldError>
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor={`${fieldsId}-unit`}>
                {messages.sizeUnit}
              </FieldLabel>
              <Select
                value={unit}
                dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
                disabled={working}
                onValueChange={(next) => {
                  setUnit(next as SizeUnit)
                  setJob("idle")
                }}
              >
                <SelectTrigger
                  id={`${fieldsId}-unit`}
                  className="min-h-11 w-full sm:min-h-0"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {Object.keys(SIZE_UNITS).map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </CardContent>
        </Card>
      )}
      {plan && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileArchive className="size-4" aria-hidden="true" />
              {messages.parts.replace("{count}", count(plan.count))}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid min-w-0 gap-4">
            {plan.name !== plan.file.name && (
              <p className="text-sm wrap-anywhere text-muted-foreground">
                {messages.outputName}
                <bdi className="block font-mono">{plan.name}</bdi>
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2">
              {canZip ? (
                <Button
                  ref={zipButton}
                  type="button"
                  onClick={() => void zipParts()}
                  aria-disabled={working || undefined}
                  className="min-h-11 aria-disabled:opacity-50 sm:min-h-0"
                >
                  {working ? (
                    <LoaderCircle
                      className="motion-safe:animate-spin"
                      data-icon="inline-start"
                    />
                  ) : (
                    <FileArchive data-icon="inline-start" />
                  )}
                  {working ? messages.packaging : messages.downloadZip}
                </Button>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {messages.zipTooMany}
                </p>
              )}
              {working && (
                <Button
                  type="button"
                  variant="outline"
                  className="min-h-11 sm:min-h-0"
                  onClick={() => {
                    cancelZip()
                    zipButton.current?.focus()
                  }}
                >
                  {messages.cancel}
                </Button>
              )}
            </div>
            <span role="status" className="sr-only">
              {working && messages.packaging}
            </span>
            {working && (
              <progress
                max={100}
                value={job.progress}
                aria-label={messages.packaging}
                className="h-1.5 w-full overflow-hidden rounded-full bg-muted text-primary [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:bg-primary"
              />
            )}
            {job === "error" && (
              <p role="alert" className="text-sm text-destructive">
                {messages.zipError}
              </p>
            )}
            <PartsList
              key={`${plan.name}-${plan.file.size}-${plan.size}`}
              plan={plan}
              lang={lang}
              messages={messages}
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}
