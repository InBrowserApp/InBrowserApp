import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/ui/table"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Barcode } from "@workspace/ui/icons"
import type { Field } from "./core/parse"
import type { Messages } from "./messages"

const example = "(01)09521234543213(17)271231(10)LOT-204B(21)00042"

export default function Gs1BarcodeParser({ messages }: { messages: Messages }) {
  const inputId = useId()
  const [input, setInput] = useState("")
  const [result, setResult] = useState<
    Field[] | "invalid" | "unavailable" | null
  >(null)
  const fields = Array.isArray(result) ? result : []
  const error = typeof result === "string" ? messages[result] : ""
  const [busy, setBusy] = useState(false)

  async function parse(source: string) {
    setBusy(true)
    setResult(null)
    try {
      const { parseGs1 } = await import("./core/parse")
      setResult((await parseGs1(source)) ?? "invalid")
    } catch {
      setResult("unavailable")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <ToolPanelCard>
        <ToolPanelCardContent>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              if (input.trim() && !busy) void parse(input)
            }}
          >
            <div className="flex flex-col gap-2">
              <Label htmlFor={inputId}>{messages.input}</Label>
              <Textarea
                id={inputId}
                dir="ltr"
                className="min-h-28 resize-y font-mono"
                aria-describedby={`${inputId}-hint`}
                spellCheck={false}
                autoComplete="off"
                value={input}
                readOnly={busy}
                onChange={(event) => {
                  setInput(event.currentTarget.value)
                  setResult(null)
                }}
              />
              <p
                className="text-sm text-muted-foreground"
                id={`${inputId}-hint`}
              >
                {messages.hint}
              </p>
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                className="min-h-11 sm:min-h-0"
                disabled={busy}
                onClick={() => {
                  setInput(example)
                  void parse(example)
                }}
              >
                {messages.example}
              </Button>
              <Button
                type="submit"
                className="min-h-11 sm:min-h-0"
                disabled={busy || !input.trim()}
              >
                <Barcode data-icon="inline-start" aria-hidden="true" />
                {busy ? messages.parsing : messages.parse}
              </Button>
            </div>
          </form>
        </ToolPanelCardContent>
      </ToolPanelCard>
      {fields.length > 0 && (
        <ToolPanelCard>
          <CardHeader className="flex flex-wrap items-center justify-between gap-3 border-b">
            <CardTitle role="status">{messages.results}</CardTitle>
            <ToolCopyButton
              value={() =>
                fields
                  .map(
                    ({ ai, value }) => `(${ai}) ${value.replaceAll("(", "\\(")}`
                  )
                  .join("\n")
              }
              copyLabel={messages.copy}
              copiedLabel={messages.copied}
              failedLabel={messages.copyFailed}
              className="min-h-11 sm:min-h-0"
            />
          </CardHeader>
          <ToolPanelCardContent>
            <Table className="table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-14 text-start">
                    {messages.ai}
                  </TableHead>
                  <TableHead className="w-2/5 text-start whitespace-normal">
                    {messages.field}
                  </TableHead>
                  <TableHead className="text-start whitespace-normal">
                    {messages.value}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fields.map(({ ai, title, value }, index) => (
                  <TableRow key={`${ai}-${index}`}>
                    <TableCell className="align-top font-mono">
                      <bdi>{ai}</bdi>
                    </TableCell>
                    <TableCell className="align-top wrap-anywhere whitespace-normal">
                      {messages.fields[ai as keyof Messages["fields"]] ??
                        (title || messages.other)}
                    </TableCell>
                    <TableCell className="align-top font-mono wrap-anywhere whitespace-pre-wrap">
                      <bdi>{value}</bdi>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
