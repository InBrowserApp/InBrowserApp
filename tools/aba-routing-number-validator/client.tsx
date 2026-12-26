import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  BadgeCheck,
  BookOpen,
  Eraser,
  TriangleAlert,
} from "@workspace/ui/icons"
import { checkRoutingNumber } from "./core/routing"
import type english from "./messages/en.json"
export type Messages = typeof english

const example = "021000021"
export default function AbaRoutingNumberValidator({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const field = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [value, setValue] = useState("")
  const [blurred, setBlurred] = useState(false)
  const check = checkRoutingNumber(value)
  const { status } = check
  const incomplete = status === "length" && check.length < 9 && !blurred
  const error =
    status !== "empty" && status !== "pass" && !incomplete ? m[status] : ""
  return (
    <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 [overflow-wrap:anywhere] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="font-semibold">
          {m.label}
        </label>
        <Button
          disabled={!ready}
          variant="outline"
          className="h-auto min-h-10 whitespace-normal"
          onClick={() => {
            setValue(value ? "" : example)
            setBlurred(false)
            field.current?.focus()
            if (!value) queueMicrotask(() => field.current?.select())
          }}
        >
          {value ? <Eraser /> : <BookOpen />}
          {value ? m.clear : m.example}
        </Button>
      </div>
      <div className="grid gap-2">
        <Input
          id={id}
          ref={field}
          disabled={!ready}
          dir="ltr"
          className="h-12 font-mono text-lg tracking-wider md:text-xl"
          inputMode="numeric"
          autoComplete="off"
          spellCheck={false}
          placeholder="•••• •••• •"
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            setBlurred(false)
          }}
          onBlur={() => setBlurred(true)}
          aria-invalid={!!error}
          aria-describedby={error ? id + "error" : id + "hint"}
        />
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </div>
      <div
        aria-live="polite"
        aria-atomic="true"
        className="grid min-w-0 gap-3 empty:hidden"
      >
        {error && (
          <p
            id={id + "error"}
            className="flex items-start gap-2 text-sm text-destructive"
          >
            <TriangleAlert className="mt-0.5 size-4 shrink-0" />
            {error}
          </p>
        )}
        {incomplete && (
          <bdi dir="ltr" className="text-sm text-muted-foreground">
            {check.length} / 9
          </bdi>
        )}
        {status === "pass" && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
              <h2 className="flex items-center gap-2 font-semibold">
                <BadgeCheck className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                {m.pass}
              </h2>
              <ToolCopyButton
                key={check.digits}
                value={check.digits}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
                className="h-auto min-h-10 whitespace-normal"
              />
            </div>
            <dl className="grid gap-2 sm:grid-cols-3">
              {[
                [m.symbol, check.digits.slice(0, 4)],
                [m.institution, check.digits.slice(4, 8)],
                [m.digit, check.digits[8]],
              ].map(([label, digits]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-2 rounded-lg bg-muted/50 p-3 sm:flex-col sm:items-start"
                >
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="font-mono text-xl font-semibold tracking-wide">
                    {digits}
                  </dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </div>
      <p className="border-t pt-4 text-sm text-muted-foreground">{m.note}</p>
    </div>
  )
}
