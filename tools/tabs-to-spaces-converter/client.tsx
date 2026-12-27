import { useLayoutEffect, useId, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, FileText } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, inputLimit } from "./core/tabs"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = "if (ready) {\n\tstart()\n\tif (debug) {\n\t\tlog()\n\t}\n}"
const editor =
  "field-sizing-fixed font-mono h-40 resize-y md:h-60 md:text-base whitespace-pre placeholder:whitespace-pre-wrap overflow-auto"
const header = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const panel = "grid min-w-0 content-start gap-3"

export default function TabsToSpacesConverter({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState("")
  const direction = useRef<HTMLSelectElement>(null)
  const tabWidth = useRef<HTMLSelectElement>(null)
  const [width, setWidth] = useState(4)
  const [leading, setLeading] = useState(true)
  const [expand, setExpand] = useState(true)
  // Read changes made to native controls before hydration.
  useLayoutEffect(() => {
    setText(source.current!.value)
    setWidth(Number(tabWidth.current!.value))
    setExpand(direction.current!.value === "expand")
  }, [])

  const editorProps = {
    dir: text ? "ltr" : "auto",
    style: { tabSize: width },
    wrap: "off",
    spellCheck: false,
    className: editor,
  }
  const tooLong = text.length > inputLimit
  const { output: result, count } = convert(
    tooLong ? "" : text,
    width,
    leading,
    expand
  )
  const select =
    "h-10 min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

  return (
    <Card>
      <CardContent className="grid gap-5 [overflow-wrap:anywhere] md:grid-cols-2">
        <div className="flex flex-wrap items-end gap-4 md:col-span-2">
          <label className="grid min-w-0 grow gap-1.5 text-sm font-medium">
            {m.direction}
            <select
              className={select}
              ref={direction}
              value={expand ? "expand" : "compress"}
              onChange={(e) => setExpand(e.target.value === "expand")}
            >
              <option value="expand">{m.expand}</option>
              <option value="compress">{m.compress}</option>
            </select>
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            {m.width}
            <select
              className={select + " w-full min-w-20"}
              ref={tabWidth}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
            >
              {[2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option value={n} key={n}>
                  {n.toLocaleString(lang)}
                </option>
              ))}
            </select>
          </label>
          <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
            <Checkbox
              checked={leading}
              onCheckedChange={(v) => setLeading(v === true)}
            />
            {m.leading}
          </label>
        </div>
        <div className={panel}>
          <div className={header}>
            <label htmlFor={id} className="font-medium">
              {m.source}
            </label>
            <Button
              variant="ghost"
              size="sm"
              className={action}
              onClick={() => {
                const sample = expand
                  ? example
                  : example.replaceAll("\t", " ".repeat(width))
                flushSync(() => setText(text ? "" : sample))
                source.current!.focus()
                if (!text) source.current!.select()
              }}
            >
              {text ? <Eraser /> : <FileText />}
              {text ? m.clear : m.example}
            </Button>
          </div>
          <Textarea
            id={id}
            ref={source}
            value={text}
            {...editorProps}
            placeholder={m.paste}
            onChange={(e) => setText(e.target.value)}
            aria-invalid={tooLong}
            aria-describedby={tooLong ? id + "error" : undefined}
          />
          {tooLong && (
            <p
              role="alert"
              id={id + "error"}
              className="text-sm text-destructive"
            >
              {m.limit}
            </p>
          )}
        </div>
        <div className={panel}>
          <div className={header}>
            <label className="font-medium" htmlFor={id + "result"}>
              {m.result}
            </label>
            <ToolCopyButton
              key={result}
              className={action}
              variant="default"
              value={result}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
          <Textarea
            id={id + "result"}
            value={result}
            {...editorProps}
            readOnly
            placeholder={text ? undefined : m.preview}
          />
          <div className={header}>
            <p role="status" className="text-sm text-muted-foreground">
              {result &&
                (count
                  ? (expand ? m.removed : m.added).replace(
                      "{count}",
                      count.toLocaleString(lang)
                    )
                  : m.unchanged)}
            </p>
            <Button
              variant="outline"
              size="sm"
              className={action}
              disabled={!result}
              onClick={() =>
                downloadBlob(
                  new Blob([result], { type: "text/plain;charset=utf-8" }),
                  "converted.txt"
                )
              }
            >
              <Download />
              {m.download}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
