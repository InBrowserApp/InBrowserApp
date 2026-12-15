import { useCallback, useId, useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { convert, type Side } from "./core/convert"
import { display, editedText } from "./core/edit"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function JsonStringEscapeUnescape({
  messages: m,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const pasted = useRef("")
  const [{ side, input }, setEdit] = useState<{ side: Side; input: string }>({
    side: "plain",
    input: "",
  })
  // Preserve a paste into either field before the page became interactive.
  const readInitial = useCallback((node: HTMLTextAreaElement | null) => {
    if (node?.value)
      setEdit({
        side: node.name === "json" ? "json" : "plain",
        input: node.value,
      })
  }, [])
  const values = convert(side, input)
  const invalid = !!values.error
  const Action = input ? Eraser : BookOpen
  const target = input ? side : "plain"
  const notice = values.error
    ? m[values.error]
    : values.json && !values.plain
      ? m.empty
      : ""

  function panel(field: Side) {
    const plain = field === "plain"
    const value = values[field] ?? ""
    return (
      <div className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5 md:row-span-2 md:grid-rows-subgrid">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id + field} className="text-base leading-snug">
            {m[field]}
          </Label>
          <ToolCopyButton
            key={value}
            value={value}
            disabled={invalid}
            variant={field === side ? "outline" : "default"}
            copyLabel={plain ? m.copyPlain : m.copyJson}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
            className="h-auto min-h-10 max-w-full whitespace-normal max-[360px]:gap-1 max-[360px]:px-1"
          />
        </div>
        <Textarea
          id={id + field}
          name={field}
          ref={readInitial}
          value={display(value)}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          aria-invalid={!plain && invalid}
          aria-describedby={!plain && notice ? id + "-status" : undefined}
          className={`field-sizing-fixed h-36 resize-y overflow-auto leading-6 placeholder:whitespace-normal md:h-60 ${plain ? "[unicode-bidi:plaintext]" : ""}`}
          // Browsers can spend seconds wrapping very long, single-line JSON.
          wrap={value && value.length <= 32_000 ? "soft" : "off"}
          dir={!plain && value ? "ltr" : undefined}
          placeholder={plain ? m.plainPlaceholder : m.jsonPlaceholder}
          onPaste={(event) => {
            pasted.current = event.clipboardData.getData("text/plain")
          }}
          onInput={(event) => {
            const area = event.currentTarget
            const next = editedText(
              value,
              area.value,
              area.selectionStart,
              pasted.current
            )
            pasted.current = ""
            setEdit({ side: field, input: next })
          }}
        />
      </div>
    )
  }

  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between gap-3">
        <p className="min-w-0 text-sm text-muted-foreground">{m.hint}</p>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="min-h-10"
          onClick={() => {
            setEdit({ side: target, input: input ? "" : m.sample })
            document.getElementById(id + target)?.focus()
          }}
        >
          <Action data-icon="inline-start" />
          {input ? m.clear : m.example}
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-y-3">
        {panel("plain")}
        {panel("json")}
      </div>
      <p
        id={id + "-status"}
        role="status"
        className={
          invalid ? "text-sm text-destructive" : "text-sm text-muted-foreground"
        }
      >
        {notice}
      </p>
    </div>
  )
}
