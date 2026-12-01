import { useEffect, useId, useMemo, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import type { renderChemistry } from "./core/render"
import { NotationToolbar } from "./notation-toolbar"
import type { Messages } from "./types"

const examples = [
  { label: "exampleFormula", source: "H2O" },
  { label: "exampleIon", source: "SO4^2-" },
  { label: "exampleReaction", source: "2H2 + O2 -> 2H2O" },
] as const
const initialSource = examples[2].source

type Renderer =
  | { status: "loading" | "unavailable" }
  | { status: "ready"; render: typeof renderChemistry }

export default function ChemicalEquationEditor({
  messages,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState<string>(initialSource)
  const [renderer, setRenderer] = useState<Renderer>({ status: "loading" })

  useEffect(() => {
    let mounted = true
    void import("./core/render").then(
      ({ renderChemistry }) => {
        if (mounted) setRenderer({ status: "ready", render: renderChemistry })
      },
      () => {
        if (mounted) setRenderer({ status: "unavailable" })
      }
    )
    return () => {
      mounted = false
    }
  }, [])

  const preview = useMemo(() => {
    if (!source.trim()) return { status: "empty" } as const
    if (renderer.status !== "ready") return { status: renderer.status }
    const result = renderer.render(source)
    if (result.status !== "ready") return result
    return {
      ...result,
      src: `data:image/svg+xml,${encodeURIComponent(result.svg)}`,
    }
  }, [renderer, source])

  function edit(text: string, slot?: string, replaceAll = false) {
    const field = editor.current
    if (!field) return

    const start = replaceAll ? 0 : field.selectionStart
    const end = replaceAll ? field.value.length : field.selectionEnd
    field.focus({ preventScroll: true })
    field.setSelectionRange(start, end)
    // Use the native edit stack so Undo also works after inserting a template.
    if (!document.execCommand?.(text ? "insertText" : "delete", false, text)) {
      field.setRangeText(text, start, end, "end")
    }
    if (slot) {
      const offset = start + text.indexOf(slot)
      field.setSelectionRange(offset, offset + slot.length)
    }
    setSource(field.value)
  }

  const status = {
    empty: messages.empty,
    invalid: messages.invalid,
    loading: messages.loading,
    unavailable: messages.renderFailed,
    ready: "",
  }[preview.status]
  const latex = preview.status === "ready" ? preview.latex : ""

  return (
    <Card className="min-w-0">
      <CardContent className="grid min-w-0 gap-6 lg:grid-cols-2">
        <div className="grid min-w-0 content-start gap-3">
          <div className="flex min-h-9 flex-wrap items-center justify-between gap-2">
            <label htmlFor={`${id}-source`} className="text-base font-medium">
              {messages.input}
            </label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="min-h-9"
              disabled={!source}
              onClick={() => edit("", undefined, true)}
            >
              <Eraser data-icon="inline-start" aria-hidden="true" />
              {messages.clear}
            </Button>
          </div>

          <NotationToolbar messages={messages} insert={edit} />

          <Textarea
            id={`${id}-source`}
            ref={editor}
            dir="ltr"
            rows={4}
            className="field-sizing-fixed min-h-28 resize-y font-mono text-base"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder={examples[0].source}
            defaultValue={initialSource}
            aria-invalid={preview.status === "invalid" || undefined}
            aria-describedby={
              preview.status === "invalid" ? `${id}-status` : undefined
            }
            onChange={(event) => setSource(event.target.value)}
          />

          <div
            role="group"
            aria-label={messages.examples}
            className="flex flex-wrap items-center gap-x-2 gap-y-1"
          >
            <span aria-hidden="true" className="text-sm text-muted-foreground">
              {messages.examples}
            </span>
            {examples.map(({ label, source: example }) => (
              <Button
                key={label}
                type="button"
                variant="ghost"
                size="sm"
                className="min-h-9 text-primary"
                onClick={() => edit(example, undefined, true)}
              >
                {messages[label]}
              </Button>
            ))}
          </div>
        </div>

        <section
          aria-labelledby={`${id}-preview`}
          className="grid min-w-0 grid-rows-[auto_1fr_auto] gap-3"
        >
          <h2
            id={`${id}-preview`}
            className="flex min-h-9 items-center text-base font-medium"
          >
            {messages.preview}
          </h2>
          <div
            dir={preview.status === "ready" ? "ltr" : undefined}
            className="flex min-h-32 min-w-0 items-center overflow-x-auto rounded-lg border bg-muted/35 p-3 sm:p-4"
          >
            {preview.status === "ready" ? (
              <img
                src={preview.src}
                alt={source}
                className="mx-auto h-auto max-w-none shrink-0 dark:invert"
              />
            ) : (
              <p
                id={`${id}-status`}
                role="status"
                className="mx-auto text-center text-sm text-muted-foreground"
              >
                {status}
              </p>
            )}
          </div>

          <div className="flex min-h-9 flex-wrap gap-2">
            <ToolCopyButton
              key={latex}
              value={latex}
              copyLabel={messages.copy}
              copiedLabel={messages.copied}
              failedLabel={messages.copyFailed}
              className="min-h-9"
            />
            <Button
              type="button"
              className="min-h-9"
              disabled={preview.status !== "ready"}
              onClick={() => {
                if (preview.status !== "ready") return
                downloadBlob(
                  new Blob([preview.svg], { type: "image/svg+xml" }),
                  "chemical-equation.svg"
                )
              }}
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {messages.download}
            </Button>
          </div>
        </section>
      </CardContent>
    </Card>
  )
}
