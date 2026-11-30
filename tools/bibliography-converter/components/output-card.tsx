import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download } from "@workspace/ui/icons"

import {
  bibliographyStyles,
  formatOptions,
  formats,
  isBibliographyStyle,
  type OutputFormat,
} from "../formats"
import type { Messages, Result } from "../types"

export const selectClass =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring"

const panelHeight = "h-52 sm:h-64 lg:h-72"
export const editorClass = `${panelHeight} field-sizing-fixed resize-y font-mono text-sm leading-relaxed`

export function OutputCard({
  id,
  target,
  result,
  messages: m,
  number,
  onChange,
}: Readonly<{
  id: string
  target: OutputFormat
  result: Result | null
  messages: Messages
  number: Intl.NumberFormat
  onChange: (format: OutputFormat) => void
}>) {
  const bibliography = result?.bibliography
  const styled = isBibliographyStyle(target)
  const extension = styled ? "html" : formats[target].extension
  const styleLabels = { apa: "APA 7", mla: "MLA 9", chicago: m.chicago }

  return (
    <Card className="min-w-0">
      <CardHeader className="gap-2">
        <label htmlFor={`${id}-target`} className="text-sm font-medium">
          {m.output}
        </label>
        <select
          id={`${id}-target`}
          className={selectClass}
          value={target}
          onChange={(event) => onChange(event.target.value as OutputFormat)}
        >
          <optgroup label={m.dataFormats}>
            {formatOptions.map(([key, { label }]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </optgroup>
          <optgroup label={m.styleFormats}>
            {bibliographyStyles.map((style) => (
              <option key={style} value={style}>
                {styleLabels[style]}
              </option>
            ))}
          </optgroup>
        </select>
      </CardHeader>
      <CardContent className="grid flex-1">
        {styled ? (
          <div
            role="region"
            aria-label={m.bibliography}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The bibliography preview needs keyboard scrolling.
            tabIndex={bibliography?.count ? 0 : undefined}
            className={`${panelHeight} overflow-auto rounded-md border border-input px-3 py-2 outline-ring`}
          >
            {bibliography?.count ? (
              <div
                className="font-serif text-sm wrap-anywhere"
                dangerouslySetInnerHTML={{ __html: bibliography.html }}
              />
            ) : (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )}
          </div>
        ) : (
          <Textarea
            aria-label={m.converted}
            className={editorClass}
            dir="ltr"
            spellCheck={false}
            readOnly
            value={result?.output ?? ""}
            placeholder={m.empty}
          />
        )}
      </CardContent>
      <CardFooter className="flex-wrap justify-end gap-2 border-t">
        <span role="status" className="me-auto text-sm text-muted-foreground">
          {result &&
            (bibliography && bibliography.count !== result.count
              ? m.styleCount
                  .replace("{shown}", number.format(bibliography.count))
                  .replace("{count}", number.format(result.count))
              : m.entries.replace("{count}", number.format(result.count)))}
        </span>
        <div className="flex flex-wrap justify-end gap-2">
          <ToolCopyButton
            key={result ? "result" : "empty"}
            size="default"
            value={result?.output ?? ""}
            html={bibliography?.html}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
          />
          {result?.file ? (
            <DocumentDownload
              file={result.file}
              filename={`references.${extension}`}
              label={m.download}
            />
          ) : (
            <Button type="button" disabled>
              <Download data-icon="inline-start" aria-hidden="true" />
              {m.download}
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  )
}
