import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Eraser, FileText } from "@workspace/ui/icons"
import { blank, generate } from "./core/tags"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function MetaTagGenerator({
  messages: m,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [data, setData] = useState(blank)
  const title = useRef<HTMLInputElement>(null)
  const { html, errors, preview } = generate(data)
  const empty = !Object.values(data).some(Boolean)
  const Action = empty ? FileText : Eraser
  function field(key: keyof typeof data) {
    const url = key === "page" || key === "image"
    const error = errors[key]
    const props = {
      id: id + key,
      autoComplete: "off",
      value: data[key],
      dir: url ? "ltr" : "auto",
      "aria-invalid": !!error,
      "aria-describedby": error ? id + key + "error" : undefined,
      onChange: (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => setData({ ...data, [key]: event.currentTarget.value }),
    }
    return (
      <div className="grid min-w-0 gap-2">
        <Label className="leading-snug" htmlFor={props.id}>
          {m[key]}
        </Label>
        {key === "description" ? (
          <Textarea {...props} className="min-h-24 md:text-base" />
        ) : (
          <Input
            {...props}
            ref={key === "title" ? title : undefined}
            className="h-11 md:text-base"
            inputMode={url ? "url" : "text"}
            spellCheck={url ? false : undefined}
            placeholder={
              key === "page"
                ? "https://example.com/herbs"
                : key === "image"
                  ? "https://example.com/herbs.jpg"
                  : undefined
            }
          />
        )}
        {error && (
          <p
            role="alert"
            id={props["aria-describedby"]}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.details}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="min-h-10"
            onClick={() => {
              setData(
                empty
                  ? {
                      title: m.sampleTitle,
                      description: m.sampleDescription,
                      page: "https://example.com/herbs",
                      image: "https://example.com/herbs.jpg",
                      alt: m.sampleAlt,
                    }
                  : blank
              )
              title.current?.focus()
            }}
          >
            <Action />
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {field("title")}
        {field("description")}
        {field("page")}
        {field("image")}
        {data.image.trim() && field("alt")}
        <p className="text-sm text-muted-foreground">{m.share}</p>
      </fieldset>
      <div className="grid min-w-0 gap-4">
        <div className="grid min-w-0 gap-3 rounded-xl border p-4 sm:p-5">
          <h2 className="font-medium">{m.preview}</h2>
          <div className="grid min-w-0 gap-1">
            {preview.page && (
              <span dir="ltr" className="truncate text-sm">
                {preview.page}
              </span>
            )}
            <span
              className="line-clamp-2 text-xl text-blue-800 dark:text-blue-300"
              dir="auto"
            >
              {preview.title || (empty ? m.title : null)}
            </span>
            <span className="line-clamp-3 text-sm" dir="auto">
              {preview.description || (empty ? m.description : null)}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">{m.previewHint}</p>
        </div>
        <div className="grid min-w-0 gap-3 rounded-xl border bg-muted/30 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.output}</h2>
            <ToolCopyButton
              key={html}
              value={html}
              variant="default"
              className="min-h-10"
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
          {html ? (
            <pre
              dir="ltr"
              className="max-h-96 overflow-auto text-sm leading-6 whitespace-pre-wrap"
            >
              <code>{html}</code>
            </pre>
          ) : (
            <p className="text-sm text-muted-foreground">
              {preview.title ? "—" : m.empty}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
