import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Label } from "@workspace/ui/components/ui/label"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Messages } from "./client"
import type { Reply } from "./convert.worker"

export function Preview({
  result,
  filename,
  messages: m,
  lang,
}: {
  result: Exclude<Reply, string>
  filename: string
  messages: Messages
  lang: string
}) {
  const { columns, preview, count, output, originalOutput } = result
  const [escapeFormulas, setEscapeFormulas] = useState(true)
  const number = new Intl.NumberFormat(lang)
  const heading = useId()
  const escapeId = useId()
  return (
    <div
      data-suppress-language-suggestion
      className="min-w-0 space-y-3 border-t p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h2 id={heading} className="font-semibold">
            {m.preview}
          </h2>
          <dl className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <div className="flex gap-1">
              <dt>{m.rows}</dt>
              <dd className="font-medium text-foreground">
                {number.format(count)}
              </dd>
            </div>
            <div className="flex gap-1">
              <dt>{m.columns}</dt>
              <dd className="font-medium text-foreground">
                {number.format(columns.length)}
              </dd>
            </div>
          </dl>
        </div>
        <Button
          type="button"
          className="w-full sm:w-auto"
          onClick={() =>
            downloadBlob(
              escapeFormulas ? output : (originalOutput ?? output),
              filename
            )
          }
        >
          <Download aria-hidden="true" data-icon="inline-start" />
          {m.download}
        </Button>
      </div>
      {originalOutput && (
        <div className="flex items-center gap-2">
          <Checkbox
            id={escapeId}
            checked={escapeFormulas}
            onCheckedChange={(value) => setEscapeFormulas(value === true)}
          />
          <Label htmlFor={escapeId}>{m.escapeFormulas}</Label>
        </div>
      )}
      <div
        role="region"
        aria-labelledby={heading}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The scroll region supports keyboard navigation.
        tabIndex={0}
        className="max-h-88 overflow-auto rounded-md border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-muted text-start">
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="px-3 py-2 text-start font-medium"
                >
                  <bdi className="block w-max max-w-52 wrap-anywhere whitespace-pre-wrap">
                    {column}
                  </bdi>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {preview.map((row, index) => (
              <tr key={index} className="border-t align-top">
                {row.map((value, column) => (
                  <td
                    key={column}
                    className="min-w-24 px-3 py-2 font-mono text-xs"
                  >
                    <bdi className="block w-max max-w-52 wrap-anywhere whitespace-pre-wrap">
                      {value}
                    </bdi>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {preview.length < count && (
        <p className="text-sm text-muted-foreground">
          {m.limited.replace("{count}", number.format(preview.length))}
        </p>
      )}
    </div>
  )
}
