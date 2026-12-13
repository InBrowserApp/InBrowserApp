import { useId, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { FieldError, FieldLabel } from "@workspace/ui/components/ui/field"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Clock3, Eraser } from "@workspace/ui/icons"

import { formatDuration, sumDurations } from "./core/time"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

const example = "1:45\n0:35\n-0:10"

export default function TimeAdder({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [text, setText] = useState("")
  const result = sumDurations(text)
  const error =
    result.status === "invalid"
      ? m.invalid.replace("{line}", String(result.line))
      : null
  const seconds = result.status === "valid" ? result.seconds : null
  const decimal = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 4,
  })
  const total = seconds === null ? "" : formatDuration(seconds)
  const hours = seconds === null ? "" : decimal.format(seconds / 3600)
  const minutes = seconds === null ? "" : decimal.format(seconds / 60)

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="grid gap-5 md:grid-cols-2 md:gap-8">
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <FieldLabel htmlFor={id}>{m.input}</FieldLabel>
            {text.trim() ? (
              <Button size="sm" variant="ghost" onClick={() => setText("")}>
                <Eraser data-icon="inline-start" />
                {m.clear}
              </Button>
            ) : (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setText(example)}
              >
                <BookOpen data-icon="inline-start" />
                {m.example}
              </Button>
            )}
          </div>
          <Textarea
            id={id}
            dir="ltr"
            spellCheck={false}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="[field-sizing:fixed] min-h-32 flex-1 resize-y font-mono text-lg leading-relaxed md:text-lg"
            aria-invalid={!!error}
            aria-describedby={error ? id + "-error" : id + "-hint"}
            placeholder={example}
          />
          <FieldError id={id + "-error"}>{error}</FieldError>
          <p
            id={id + "-hint"}
            className="text-sm leading-relaxed text-muted-foreground"
          >
            {m.hint}
          </p>
        </div>
        <div className="flex min-w-0 flex-col justify-center gap-4 rounded-xl bg-muted/50 p-4">
          <div className="flex flex-wrap items-center gap-2 text-sm font-medium">
            <Clock3
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {m.total}
          </div>
          <output
            htmlFor={id}
            aria-label={m.total}
            className="text-4xl font-semibold tracking-tight [overflow-wrap:anywhere] tabular-nums"
          >
            <bdi dir="ltr">{total || "—"}</bdi>
          </output>
          <ToolCopyButton
            value={total}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            variant="default"
            className="w-fit"
          />
          <dl className="grid gap-2 border-t pt-3 text-sm tabular-nums">
            {[
              [m.decimal, hours],
              [m.minutes, minutes],
              [
                m.seconds,
                seconds?.toLocaleString(lang, { useGrouping: false }),
              ],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex flex-wrap items-center justify-between gap-x-2"
              >
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="flex items-center gap-1 font-medium">
                  <bdi>{value || "—"}</bdi>
                  {label === m.decimal && (
                    <ToolCopyButton
                      value={hours}
                      copyLabel={m.copyDecimal}
                      copiedLabel={m.copied}
                      size="icon-sm"
                      variant="ghost"
                    />
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
