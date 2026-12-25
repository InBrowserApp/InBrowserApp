import { useEffect, useId, useRef, useState } from "react"
import {
  canCopyHtml,
  ToolCopyButton,
} from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Check, Eraser, FileText } from "@workspace/ui/icons"
import { empty, signature, type Details } from "./signature"
import type english from "./messages/en.json"

export type Messages = typeof english
const fields = ["name", "role", "company", "email", "phone", "web"] as const
const colors = {
  blue: "#183f70",
  green: "#08675e",
  red: "#882343",
  black: "#171717",
}
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const modes: Partial<Record<keyof Details, "email" | "tel" | "url">> = {
  email: "email",
  phone: "tel",
  web: "url",
}

export default function EmailSignatureGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const [details, setDetails] = useState(empty)
  const [accent, setAccent] = useState(colors.blue)
  const [clipboard, setClipboard] = useState<{ rich: boolean; text: boolean }>()
  const [editing, setEditing] = useState("")
  const id = useId()
  const preview = useRef<HTMLDivElement>(null)
  useEffect(
    () =>
      setClipboard({
        rich: canCopyHtml(),
        text: typeof navigator.clipboard?.writeText === "function",
      }),
    []
  )
  const example = {
    name: m.sampleName,
    role: m.sampleRole,
    company: m.sampleCompany,
    email: "sam@example.com",
    phone: "+1 202 555 0123",
    web: "example.com",
  }
  const sample = !fields.some((key) => details[key])
  const values: Details = { ...details }
  for (const key of fields) values[key] = details[key].trim()
  const data = sample ? example : values
  const { title, contacts, errors, text } = signature(data)
  const disabled = sample || !values.name || errors.email || errors.web
  const warnings: Partial<Record<keyof Details, string>> = {}
  if (errors.email && editing !== "email") warnings.email = m.emailError
  if (errors.web && editing !== "web") warnings.web = m.webError
  const problem = warnings.email || warnings.web
  const html = () => preview.current!.innerHTML
  return (
    <fieldset
      disabled={!clipboard}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className={panel}>
        {fields.map((key) => {
          const mode = modes[key]
          const error = warnings[key]
          return (
            <div key={key} className="grid min-w-0 gap-1.5">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <label htmlFor={id + key} className="text-sm font-medium">
                  {m[key]}
                </label>
                {key === "name" && (
                  <Button
                    size="sm"
                    variant="ghost"
                    className={action}
                    onClick={() => setDetails(sample ? example : empty)}
                  >
                    {sample ? <FileText /> : <Eraser />}
                    {sample ? m.example : m.clear}
                  </Button>
                )}
              </div>
              <Input
                id={id + key}
                value={details[key]}
                placeholder={example[key]}
                dir={mode ? "ltr" : "auto"}
                inputMode={mode}
                autoComplete="off"
                spellCheck={false}
                className="h-11 md:text-base"
                onChange={(e) =>
                  setDetails({ ...details, [key]: e.currentTarget.value })
                }
                onFocus={() => setEditing(key)}
                onBlur={() => setEditing("")}
                aria-invalid={!!error}
                aria-describedby={error ? id + key + "-error" : undefined}
              />
              {error && (
                <p
                  role="alert"
                  id={id + key + "-error"}
                  className="text-sm text-destructive"
                >
                  {error}
                </p>
              )}
            </div>
          )
        })}
      </div>
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.preview}</h2>
          {sample && (
            <span className="text-sm text-muted-foreground">{m.sample}</span>
          )}
        </div>
        <div
          className="grid min-h-52 min-w-0 content-center rounded-lg border bg-white p-4 sm:p-6"
          ref={preview}
        >
          <table
            role="presentation"
            cellPadding={0}
            cellSpacing={0}
            dir="auto"
            style={{
              borderCollapse: "collapse",
              fontFamily: "Arial, sans-serif",
              textAlign: "start",
              overflowWrap: "anywhere",
              color: "#263343",
              fontSize: 14,
              lineHeight: 1.5,
            }}
          >
            <tbody>
              <tr>
                <td style={{ borderTop: "3px solid " + accent, paddingTop: 8 }}>
                  {data.name && (
                    <div
                      style={{
                        fontSize: 19,
                        fontWeight: "bold",
                        color: accent,
                      }}
                    >
                      {data.name}
                    </div>
                  )}
                  {title && <div>{title}</div>}
                  {contacts.map(({ text, href }, i) => (
                    <div key={i} style={{ paddingTop: i === 0 ? 6 : 0 }}>
                      <span dir="ltr">
                        {href ? (
                          <a
                            href={href}
                            target={
                              href.startsWith("http") ? "_blank" : undefined
                            }
                            rel="noopener noreferrer"
                            style={{
                              color: accent,
                              textDecoration: "underline",
                            }}
                          >
                            {text}
                          </a>
                        ) : (
                          text
                        )}
                      </span>
                    </div>
                  ))}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <fieldset className="flex min-w-0 flex-wrap gap-2">
          <legend className="mb-2 text-sm font-medium">{m.accent}</legend>
          {Object.entries(colors).map(([key, color]) => (
            <label key={key} className="relative cursor-pointer">
              <input
                type="radio"
                name={id + "-accent"}
                aria-label={m[key as keyof typeof colors]}
                checked={accent === color}
                onChange={() => setAccent(color)}
                className="peer sr-only"
              />
              <span
                title={m[key as keyof typeof colors]}
                style={{ backgroundColor: color }}
                className="grid size-10 place-content-center rounded-full border border-white/40 text-white peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2"
              >
                {accent === color && <Check className="size-5" />}
              </span>
            </label>
          ))}
        </fieldset>
        <div key={accent + text} className="flex flex-wrap gap-2">
          <ToolCopyButton
            className={action}
            disabled={disabled || !(clipboard?.rich || clipboard?.text)}
            value={text}
            html={html}
            variant="default"
            copyLabel={clipboard?.rich === false ? m.copyText : m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
          <ToolCopyButton
            className={action}
            disabled={disabled || !clipboard?.text}
            value={html}
            copyLabel={m.html}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        {problem ? (
          <p className="text-sm text-destructive md:hidden" aria-hidden="true">
            {problem}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            {!values.name
              ? m.missing
              : clipboard?.rich === false
                ? m.fallback
                : m.hint}
          </p>
        )}
      </section>
    </fieldset>
  )
}
