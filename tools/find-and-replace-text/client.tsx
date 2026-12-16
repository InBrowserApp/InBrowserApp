import { useCallback, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Eraser, FileText } from "@workspace/ui/icons"
import { preview } from "./core/replace"
import type english from "./messages/en.json"

export type Messages = typeof english
const editor =
  "field-sizing-fixed h-40 resize-y font-mono text-base md:h-60 md:text-base"
const blank = { source: "", find: "", replace: "" }
const example = {
  source:
    "https://old.example/docs\nhttps://old.example/news\nhttps://other.example/about",
  find: "old.example",
  replace: "new.example",
}

export default function FindAndReplaceText({
  messages: m,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [input, setInput] = useState(blank)
  const [match, setMatch] = useState(true)
  const hydrate = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    const fields = node.querySelectorAll<HTMLTextAreaElement>("textarea[name]")
    for (const field of fields) {
      if (field.value)
        setInput((current) => ({ ...current, [field.name]: field.value }))
    }
  }, [])
  const empty = !input.source && !input.find && !input.replace
  const output = preview(input.source, input.find, input.replace, match)
  const error = typeof output === "string" ? m[output] : ""
  const result = output && typeof output !== "string" ? output : null
  const Action = empty ? FileText : Eraser

  return (
    <Card>
      <CardContent ref={hydrate} className="grid min-w-0 gap-5 md:grid-cols-2">
        <div className="grid min-w-0 content-start gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={id + "source"} className="text-base">
              {m.source}
            </Label>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="min-h-10"
              onClick={() => {
                setInput(empty ? example : blank)
                setMatch(true)
                source.current?.focus()
              }}
            >
              <Action data-icon="inline-start" />
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <Textarea
            ref={source}
            id={id + "source"}
            name="source"
            autoCapitalize="none"
            autoCorrect="off"
            dir="auto"
            spellCheck={false}
            className={editor}
            value={input.source}
            placeholder={m.paste}
            onChange={(event) =>
              setInput({ ...input, source: event.currentTarget.value })
            }
          />
          <div className="grid gap-3 lg:grid-cols-2">
            {(["find", "replace"] as const).map((key) => (
              <div key={key} className="grid min-w-0 content-start gap-2">
                <Label htmlFor={id + key}>{m[key]}</Label>
                <Textarea
                  name={key}
                  autoCapitalize="none"
                  autoCorrect="off"
                  id={id + key}
                  dir="auto"
                  autoComplete="off"
                  spellCheck={false}
                  className="max-h-48 min-h-20 resize-y font-mono text-base md:text-base"
                  placeholder={key === "find" ? m.query : m.remove}
                  value={input[key]}
                  onChange={(event) =>
                    setInput({ ...input, [key]: event.currentTarget.value })
                  }
                />
              </div>
            ))}
          </div>
          <Label className="min-h-10 cursor-pointer leading-snug">
            <Checkbox
              checked={match}
              onCheckedChange={(checked) => setMatch(checked === true)}
            />
            {m.match}
          </Label>
        </div>
        <div className="grid min-w-0 content-start gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={id + "result"} className="text-base">
              {m.result}
            </Label>
            <ToolCopyButton
              key={result?.text}
              className="min-h-10"
              variant="default"
              value={result?.text ?? ""}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
          <Textarea
            id={id + "result"}
            dir="auto"
            readOnly
            spellCheck={false}
            className={editor}
            placeholder={
              !output ? m.preview : result?.text === "" ? m.deleted : undefined
            }
            value={result?.text ?? ""}
          />
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <p role="status" className="text-sm text-muted-foreground">
            {result &&
              (result.count
                ? m.matches.replace("{count}", String(result.count))
                : m.none)}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
