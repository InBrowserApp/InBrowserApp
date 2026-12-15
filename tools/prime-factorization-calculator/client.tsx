import { useCallback, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { factor } from "./core/factor"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function PrimeFactorizationCalculator({
  messages: m,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const field = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState("")
  const hydrate = useCallback((node: HTMLInputElement | null) => {
    field.current = node
    if (node) setInput(node.value)
  }, [])
  const result = factor(input)
  const empty = !input.trim()
  const invalid = !empty && !result
  const list = result?.divisors.join(", ") ?? ""

  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 content-center gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id} className="text-base">
            {m.number}
          </Label>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="min-h-9"
            onClick={() => {
              setInput(empty ? "360" : "")
              field.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Input
          ref={hydrate}
          id={id}
          dir="ltr"
          inputMode="numeric"
          autoComplete="off"
          placeholder="360"
          value={input}
          onChange={(event) => setInput(event.currentTarget.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={id + "-hint"}
          className="h-11 font-mono md:text-lg"
        />
        <p
          id={id + "-hint"}
          aria-live="polite"
          className={
            invalid
              ? "text-sm text-destructive"
              : "text-sm text-muted-foreground"
          }
        >
          {invalid ? m.invalid : m.hint}
        </p>
      </div>
      <div className="grid min-w-0 content-center gap-2 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium">{m.factors}</span>
          <ToolCopyButton
            key={result?.product}
            size="icon-sm"
            value={result?.product ?? ""}
            copyLabel={m.copyFactors}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
          />
        </div>
        <div role="status" className="grid gap-2">
          {result?.kind !== "one" && (
            <bdi dir="ltr" className="text-2xl font-semibold">
              {result?.product || "—"}
            </bdi>
          )}
          {result?.expanded && (
            <bdi dir="ltr" className="text-muted-foreground">
              {result.expanded}
            </bdi>
          )}
          {result && <span className="text-sm">{m[result.kind]}</span>}
        </div>
      </div>
      {result && (
        <div
          key={result.product}
          className="grid min-w-0 gap-2 rounded-xl border bg-card p-4 sm:p-5 md:col-span-2"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium">
              {m.divisors} ({result.divisors.length})
            </span>
            <ToolCopyButton
              size="icon-sm"
              value={list}
              copyLabel={m.copyDivisors}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
            />
          </div>
          <bdi
            dir="ltr"
            className="max-h-60 overflow-auto leading-7 tabular-nums"
          >
            {list}
          </bdi>
        </div>
      )}
    </div>
  )
}
