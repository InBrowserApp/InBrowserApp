import { useEffect, useId, useRef, useState } from "react"

import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import {
  ToolPanelCard,
  ToolPanelCardContent,
  ToolPanelCardFooter,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader } from "@workspace/ui/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/ui/field"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Code, FileJson2, ImageIcon, LoaderCircle } from "@workspace/ui/icons"

import { PreviewPanel, type Preview } from "./components/preview-panel"
import { dimensionsFor } from "./core/document"
import { renderPng } from "./render-png"
import { sample } from "./sample"
import type { Messages } from "./messages"

type ErrorKind = "fileError" | "sizeError" | "renderError"

export default function HtmlToPngConverter({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const sourceId = useId()
  const hintId = useId()
  const heightId = useId()
  const widthId = useId()
  const sizeErrorId = useId()
  const importer = useTextFileImport()
  const revision = useRef(0)
  const [source, setSource] = useState("")
  const [sourceName, setSourceName] = useState<string>()
  const [width, setWidth] = useState("800")
  const [height, setHeight] = useState("450")
  const [preview, setPreview] = useState<Preview>()
  const [status, setStatus] = useState<"idle" | "working" | ErrorKind>("idle")
  const working = status === "working"
  const error = status === "idle" || status === "working" ? undefined : status

  useEffect(
    () => () => {
      revision.current++
    },
    []
  )

  function invalidate() {
    revision.current++
    setStatus("idle")
    setPreview(undefined)
  }

  function replaceSource(value: string, fileName?: string) {
    importer.cancel()
    invalidate()
    setSource(value)
    setSourceName(fileName)
  }

  async function convert() {
    importer.cancel()
    const size = dimensionsFor(width, height)
    if (!size) {
      setStatus("sizeError")
      return
    }

    const request = ++revision.current
    setStatus("working")
    try {
      const blob = await renderPng(source, size)
      if (request === revision.current) {
        setPreview({ ...size, blob })
        setStatus("idle")
      }
    } catch {
      if (request === revision.current) setStatus("renderError")
    }
  }

  return (
    <div className="grid min-w-0 gap-3 md:grid-cols-2">
      <form
        noValidate
        className="min-w-0"
        onSubmit={(event) => {
          event.preventDefault()
          void convert()
        }}
      >
        <ToolPanelCard>
          <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b pb-4">
            <div className="min-w-0 space-y-1">
              <FieldLabel htmlFor={sourceId}>
                <Code
                  aria-hidden="true"
                  className="size-4 text-muted-foreground"
                />
                {messages.source}
              </FieldLabel>
              {sourceName && (
                <p className="text-xs wrap-anywhere text-muted-foreground">
                  <bdi>{sourceName}</bdi>
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-1">
              <ToolOpenTextFile
                accept=".html,.htm,.txt"
                label={messages.openFile}
                size="sm"
                onFile={(file) => {
                  invalidate()
                  void importer.read(
                    file,
                    (value) => replaceSource(value, file.name),
                    () => setStatus("fileError")
                  )
                }}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => replaceSource(sample)}
              >
                <FileJson2 aria-hidden="true" data-icon="inline-start" />
                {messages.useSample}
              </Button>
            </div>
          </CardHeader>
          <ToolPanelCardContent className="gap-4">
            <Field>
              <Textarea
                id={sourceId}
                value={source}
                dir="ltr"
                spellCheck={false}
                autoCapitalize="off"
                aria-describedby={hintId}
                className="[field-sizing:fixed] h-48 resize-y font-mono"
                onChange={(event) => {
                  importer.cancel()
                  invalidate()
                  setSource(event.target.value)
                }}
              />
              <FieldDescription id={hintId}>
                {messages.sourceHint}
              </FieldDescription>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  id: widthId,
                  label: messages.width,
                  value: width,
                  set: setWidth,
                },
                {
                  id: heightId,
                  label: messages.height,
                  value: height,
                  set: setHeight,
                },
              ].map(({ id, label, value, set }) => (
                <Field
                  key={id}
                  data-invalid={error === "sizeError" || undefined}
                >
                  <FieldLabel htmlFor={id}>{label}</FieldLabel>
                  <Input
                    id={id}
                    type="number"
                    inputMode="numeric"
                    min={1}
                    step={1}
                    value={value}
                    dir="ltr"
                    aria-invalid={error === "sizeError"}
                    aria-describedby={
                      error === "sizeError" ? sizeErrorId : undefined
                    }
                    onChange={(event) => {
                      invalidate()
                      set(event.target.value)
                    }}
                  />
                </Field>
              ))}
            </div>
            {error && (
              <FieldError id={error === "sizeError" ? sizeErrorId : undefined}>
                {messages[error]}
              </FieldError>
            )}
          </ToolPanelCardContent>
          <ToolPanelCardFooter className="border-t py-3">
            <Button
              type="submit"
              disabled={!source.trim() || working}
              aria-busy={working}
            >
              {working ? (
                <LoaderCircle
                  aria-hidden="true"
                  data-icon="inline-start"
                  className="animate-spin"
                />
              ) : (
                <ImageIcon aria-hidden="true" data-icon="inline-start" />
              )}
              {working ? messages.working : messages.convert}
            </Button>
          </ToolPanelCardFooter>
        </ToolPanelCard>
      </form>
      <PreviewPanel
        image={preview}
        fileName={sourceName}
        lang={lang}
        messages={messages}
      />
    </div>
  )
}
