import { useId, useMemo, useRef, useState } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Eraser, FileText } from "@workspace/ui/icons"

import { convertFormula } from "./core/convert"
import type { Messages } from "./types"

const sample = String.raw`\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}`
const layouts = [
  { name: "inline", display: false },
  { name: "display", display: true },
] as const
const editorClass =
  "field-sizing-fixed h-32 resize-y font-mono text-sm leading-relaxed sm:h-44"

export default function LatexToMathmlConverter({
  messages,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const field = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState("")
  const [displayOverride, setDisplayOverride] = useState<boolean | null>(null)
  const result = useMemo(
    () => convertFormula(source, displayOverride),
    [source, displayOverride]
  )
  const mathml = result.state === "converted" ? result.mathml : ""
  const file = useMemo(
    () =>
      mathml ? new Blob([mathml], { type: "application/mathml+xml" }) : null,
    [mathml]
  )
  const invalid = result.state === "invalid"

  return (
    <Card className="min-w-0">
      <CardContent className="grid gap-5">
        <div className="grid min-w-0 gap-4 lg:grid-cols-2">
          <div className="grid min-w-0 content-start gap-2">
            <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <label htmlFor={`${id}-source`} className="text-base font-medium">
                {messages.input}
              </label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="min-h-9"
                onClick={() => {
                  setSource(source ? "" : sample)
                  field.current?.focus()
                }}
              >
                {source ? (
                  <Eraser data-icon="inline-start" aria-hidden="true" />
                ) : (
                  <FileText data-icon="inline-start" aria-hidden="true" />
                )}
                {source ? messages.clear : messages.example}
              </Button>
            </div>
            <Textarea
              id={`${id}-source`}
              ref={field}
              className={editorClass}
              dir="ltr"
              spellCheck={false}
              autoCapitalize="off"
              value={source}
              placeholder={messages.inputPlaceholder}
              aria-invalid={invalid}
              aria-describedby={invalid ? `${id}-error` : undefined}
              onChange={(event) => setSource(event.target.value)}
            />
            {invalid && (
              <p id={`${id}-error`} className="text-sm text-destructive">
                {messages.invalid}
              </p>
            )}
            <fieldset className="mt-1 min-w-0">
              <legend className="mb-2 font-medium">{messages.layout}</legend>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {layouts.map(({ name, display }) => (
                  <label key={name} className="flex min-h-8 items-center gap-2">
                    <input
                      type="radio"
                      name={`${id}-layout`}
                      className="size-4 accent-primary"
                      checked={result.display === display}
                      onChange={() => setDisplayOverride(display)}
                    />
                    {messages[name]}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="grid min-w-0 content-start gap-2">
            <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <label htmlFor={`${id}-output`} className="text-base font-medium">
                {messages.output}
              </label>
              <ToolCopyButton
                value={mathml}
                variant="default"
                className="min-h-9"
                copyLabel={messages.copy}
                copiedLabel={messages.copied}
                failedLabel={messages.copyFailed}
              />
            </div>
            <Textarea
              id={`${id}-output`}
              className={`${editorClass} bg-muted/40`}
              dir="ltr"
              spellCheck={false}
              value={mathml}
              placeholder={messages.outputPlaceholder}
              readOnly
            />
            {file && (
              <div className="flex justify-end">
                <DocumentDownload
                  file={file}
                  filename="formula.mml"
                  label={messages.download}
                />
              </div>
            )}
          </div>
        </div>

        <section
          aria-labelledby={`${id}-preview`}
          className="grid min-w-0 gap-2"
        >
          <h2 id={`${id}-preview`} className="font-medium">
            {messages.preview}
          </h2>
          {mathml ? (
            <div
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Long equations can be scrolled by keyboard.
              tabIndex={0}
              dir="ltr"
              className="overflow-auto rounded-md border bg-muted/30 px-4 py-5 text-center text-xl [counter-reset:tmlEqnNo]"
            >
              <div
                className="w-full min-w-max"
                dangerouslySetInnerHTML={{ __html: mathml }}
              />
            </div>
          ) : (
            <p className="rounded-md border bg-muted/30 px-4 py-5 text-muted-foreground">
              {messages.previewPlaceholder}
            </p>
          )}
        </section>
      </CardContent>
    </Card>
  )
}
