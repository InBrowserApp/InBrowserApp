import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { build, empty } from "./mailto"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-10 whitespace-normal"

export default function MailtoLinkGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [draft, setDraft] = useState(empty)
  const { errors, link, html } = build(draft, m.defaultLabel)
  function field(key: keyof typeof empty) {
    const error = key === "body" || key === "label" ? undefined : errors[key]
    const address = key === "to" || key === "cc" || key === "bcc"
    const props = {
      id: id + key,
      dir: address ? "ltr" : "auto",
      autoComplete: "off",
      value: draft[key],
      "aria-invalid": !!error,
      "aria-describedby": error
        ? id + key + "error"
        : address
          ? id + "hint"
          : undefined,
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => setDraft({ ...draft, [key]: e.target.value }),
    }
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="block leading-snug">
          {m[key]}
        </Label>
        {key === "body" ? (
          <Textarea {...props} className="min-h-28 md:text-base" />
        ) : (
          <Input
            {...props}
            className="h-11 md:text-base"
            inputMode={address ? "email" : "text"}
            spellCheck={!address}
            placeholder={key === "label" ? m.defaultLabel : undefined}
            onPaste={(e) => {
              if (key === "label") return
              const text = e.clipboardData.getData("text")
              if (/[\r\n]/.test(text)) {
                e.preventDefault()
                const input = e.currentTarget
                const next =
                  draft[key].slice(0, input.selectionStart ?? 0) +
                  text +
                  draft[key].slice(input.selectionEnd ?? 0)
                setDraft({ ...draft, [key]: next })
              }
            }}
          />
        )}
        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + key + "error"}
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  function output(key: "link" | "html", value: string) {
    return (
      <div className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label className="text-base font-medium" htmlFor={id + key}>
            {m[key]}
          </Label>
          <ToolCopyButton
            key={value}
            className={action}
            value={value}
            copyLabel={key === "link" ? m.copyLink : m.copyHtml}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            variant={key === "link" ? "default" : "outline"}
          />
        </div>
        <Textarea
          id={id + key}
          className="max-h-60 min-h-28 bg-background font-mono text-sm"
          dir="ltr"
          readOnly
          value={value}
          spellCheck={false}
        />
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
        disabled={!ready}
      >
        {field("to")}
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
        <div className="grid gap-3 sm:grid-cols-2 sm:[&>div]:row-span-3 sm:[&>div]:grid-rows-subgrid">
          {field("cc")}
          {field("bcc")}
        </div>
        <p className="text-sm text-muted-foreground">{m.warning}</p>
        {field("subject")}
        {field("body")}
        {field("label")}
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() =>
              setDraft({
                ...empty,
                to: "hello@example.com",
                subject: m.sampleSubject,
                body: m.sampleBody,
              })
            }
          >
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            disabled={!Object.values(draft).some(Boolean)}
            onClick={() => setDraft(empty)}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <div className="grid min-w-0 gap-5 rounded-xl border bg-muted/30 p-4 sm:p-5">
        {link && html ? (
          <>
            {output("link", link)}
            {output("html", html)}
          </>
        ) : (
          <div role="status" className="grid gap-2">
            <h2 className="font-medium">{m.link}</h2>
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : m.empty}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
