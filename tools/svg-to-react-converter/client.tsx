import { useEffect, useId, useMemo, useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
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
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, FileImage } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"

import { isComponentName, nameFromFilename } from "./core/component-name"
import type { Format } from "./core/svg-to-react"
import type { Messages } from "./messages"

const example = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <title>Mountain badge</title>
  <defs>
    <linearGradient id="mountain-sky" x2="0" y2="1">
      <stop offset="0" stop-color="#22d3ee"/>
      <stop offset="1" stop-color="#6366f1"/>
    </linearGradient>
  </defs>
  <circle cx="48" cy="48" r="45" fill="url(#mountain-sky)"/>
  <path d="m15 66 20-26 11 12 14-21 21 35z" fill="#e0f2fe"
    stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="28" cy="29" r="5" fill="#fef3c7"/>
</svg>`

type Converter = typeof import("./core/svg-to-react")

export default function SvgToReactConverter({
  messages,
}: {
  messages: Messages
}) {
  const sourceId = useId()
  const nameId = useId()
  const formatId = useId()
  const errorId = useId()
  const outputId = useId()
  const fileInput = useRef<HTMLInputElement>(null)
  const sourceRevision = useRef(0)

  const [source, setSource] = useState("")
  const [name, setName] = useState("SvgIcon")
  const [format, setFormat] = useState<Format>("jsx")
  const [readError, setReadError] = useState(false)
  const [converter, setConverter] = useState<Converter | "loadError" | null>(
    null
  )
  const hasSource = Boolean(source.trim())

  useEffect(() => {
    if (!hasSource || converter) return
    let active = true
    void import("./core/svg-to-react").then(
      (module) => {
        if (active) setConverter(module)
      },
      () => {
        if (active) setConverter("loadError")
      }
    )
    return () => {
      active = false
    }
  }, [hasSource, converter])

  const result = useMemo(
    () =>
      hasSource && converter && converter !== "loadError"
        ? converter.parseSvg(source)
        : null,
    [hasSource, converter, source]
  )
  const componentName = name.trim()
  const invalidName =
    result?.state === "ready" && !isComponentName(componentName)
  const code = useMemo(
    () =>
      result?.state === "ready" &&
      converter &&
      converter !== "loadError" &&
      !invalidName
        ? converter.formatComponent(result.root, componentName, format)
        : "",
    [result, converter, invalidName, componentName, format]
  )
  const preview = result?.state === "ready" ? result.preview : ""
  const previewBlob = useMemo(
    () => (preview ? new Blob([preview], { type: "image/svg+xml" }) : null),
    [preview]
  )
  const previewUrl = useObjectUrl(previewBlob)
  const sourceError = readError
    ? messages.readError
    : hasSource && converter === "loadError"
      ? messages.loadError
      : result && result.state !== "ready"
        ? messages[result.state]
        : ""

  function updateSource(value: string) {
    sourceRevision.current += 1
    setReadError(false)
    setSource(value)
  }

  async function openFile(file: File) {
    const revision = ++sourceRevision.current
    setReadError(false)
    try {
      const text = await file.text()
      if (revision !== sourceRevision.current) return
      setName(nameFromFilename(file.name))
      setSource(text)
    } catch {
      if (revision === sourceRevision.current) setReadError(true)
    }
  }

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>
              <label htmlFor={sourceId}>{messages.svgSource}</label>
            </CardTitle>
            <div className="flex flex-wrap gap-2">
              <input
                ref={fileInput}
                type="file"
                accept=".svg,image/svg+xml"
                hidden
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0]
                  event.currentTarget.value = ""
                  if (file) void openFile(file)
                }}
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => fileInput.current?.click()}
              >
                <FileImage data-icon="inline-start" />
                {messages.openSvg}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => {
                  updateSource(example)
                  setName("MountainBadge")
                }}
              >
                {messages.tryExample}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex grow flex-col gap-3">
            <Textarea
              id={sourceId}
              dir="ltr"
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              value={source}
              onChange={(event) => updateSource(event.currentTarget.value)}
              placeholder={messages.pasteSvg}
              aria-invalid={Boolean(sourceError)}
              aria-describedby={sourceError ? errorId : undefined}
              className="field-sizing-fixed h-52 min-h-32 grow resize-y font-mono text-sm lg:h-72"
            />
            {sourceError ? (
              <FieldError id={errorId}>{sourceError}</FieldError>
            ) : null}
          </CardContent>
          {previewUrl && preview ? (
            <CardFooter>
              <figure className="flex items-center gap-3">
                <div className="flex size-16 shrink-0 items-center justify-center rounded-md border bg-white p-1">
                  <img
                    alt=""
                    src={previewUrl}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <figcaption className="text-sm font-medium">
                  {messages.svgPreview}
                </figcaption>
              </figure>
            </CardFooter>
          ) : null}
        </Card>
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>
              <label htmlFor={outputId}>{messages.component}</label>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex grow flex-col gap-3">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
              <Field className="min-w-0 gap-2">
                <FieldLabel htmlFor={nameId}>
                  {messages.componentName}
                </FieldLabel>
                <Input
                  id={nameId}
                  dir="ltr"
                  className="font-mono"
                  value={name}
                  onChange={(event) => setName(event.currentTarget.value)}
                  aria-invalid={invalidName}
                  aria-describedby={invalidName ? `${nameId}-error` : undefined}
                  autoCapitalize="off"
                  spellCheck={false}
                />
              </Field>
              <Field className="gap-2">
                <FieldLabel htmlFor={formatId}>
                  {messages.outputFormat}
                </FieldLabel>
                <Select
                  value={format}
                  onValueChange={(value) => setFormat(value as Format)}
                >
                  <SelectTrigger id={formatId} className="min-w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="jsx">JSX</SelectItem>
                    <SelectItem value="tsx">TSX</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
            {invalidName ? (
              <FieldError id={`${nameId}-error`}>
                {messages.invalidName}
              </FieldError>
            ) : null}
            <Textarea
              id={outputId}
              dir="ltr"
              readOnly
              spellCheck={false}
              value={code}
              placeholder={
                hasSource && !converter
                  ? messages.converting
                  : messages.outputPlaceholder
              }
              className="field-sizing-fixed h-52 min-h-32 grow resize-y font-mono text-sm lg:h-72"
            />
          </CardContent>
          <CardFooter className="flex flex-wrap justify-end gap-2">
            <ToolCopyButton
              value={code}
              copyLabel={messages.copyCode}
              copiedLabel={messages.copied}
              failedLabel={messages.copyFailed}
            />
            <Button
              type="button"
              size="sm"
              disabled={!code}
              onClick={() =>
                downloadBlob(
                  new Blob([code], { type: "text/plain;charset=utf-8" }),
                  `${componentName}.${format}`
                )
              }
            >
              <Download data-icon="inline-start" />
              {messages.download}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
