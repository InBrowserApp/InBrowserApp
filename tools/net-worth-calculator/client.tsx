import { useId, useRef, useState, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, groups, example, type Entries } from "./core/worth"
import type english from "./messages/en.json"

export type Messages = typeof english
export default function NetWorthCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, set] = useState<Entries>({})
  const empty = Object.values(input).every((value) => !value.trim())
  const { errors, result } = calculate(input, lang)
  const copy =
    result && !empty
      ? (["assets", "debts", "net"] as const)
          .map((key) => m[key] + " — " + result[key])
          .join("\n")
      : ""
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm md:col-span-2">
        <p className="flex-1 basis-56 text-muted-foreground">{m.hint}</p>
        <Button
          size="sm"
          variant="ghost"
          className="h-auto min-h-10 max-w-full whitespace-normal"
          onClick={() => {
            set(empty ? example : {})
            first.current?.focus()
            if (empty) requestAnimationFrame(() => first.current?.select())
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <section className="@container sticky top-2 z-10 flex min-w-0 items-center justify-between gap-2 rounded-xl border bg-card p-3 shadow-sm sm:p-4 md:static md:col-span-2 md:shadow-none">
        <div role="status" className="grid min-w-0 gap-0.5">
          <h2 className="text-sm font-medium">{m.net}</h2>
          <bdi
            dir="ltr"
            className="text-[min(2rem,6.5cqi)] font-semibold tracking-tight tabular-nums rtl:text-right"
          >
            {result?.net ?? "—"}
          </bdi>
          {result?.negative && (
            <p className="text-sm text-muted-foreground">{m.negative}</p>
          )}
        </div>
        <ToolCopyButton
          key={copy}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          size="icon-sm"
          className="size-11"
        />
      </section>
      {(["assets", "debts"] as const).map((group) => (
        <section
          key={group}
          className="@container grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-1 border-b pb-3 font-semibold">
            <h2>{m[group]}</h2>
            <bdi dir="ltr" className="tabular-nums">
              {result?.[group] ?? "—"}
            </bdi>
          </div>
          <p className="text-sm text-muted-foreground">
            {group === "assets" ? m.assetHint : m.debtHint}
          </p>
          {groups[group].map((key) => (
            <div
              key={key}
              className="grid min-w-0 items-center gap-x-3 gap-y-1 @[360px]:grid-cols-2"
            >
              <Label htmlFor={id + key} className="leading-snug hyphens-auto">
                {m[key]}
              </Label>
              <Input
                id={id + key}
                ref={key === "cash" ? first : undefined}
                dir="ltr"
                autoComplete="off"
                inputMode="decimal"
                className="h-11 min-w-0 scroll-mt-36 tabular-nums md:text-base"
                placeholder="0"
                value={input[key] ?? ""}
                onChange={(e) => set({ ...input, [key]: e.target.value })}
                aria-invalid={errors.has(key)}
                aria-describedby={
                  errors.has(key) ? id + key + "error" : undefined
                }
              />
              {errors.has(key) && (
                <p
                  role="alert"
                  className="col-span-full text-sm text-destructive"
                  id={id + key + "error"}
                >
                  {m.invalid}
                </p>
              )}
            </div>
          ))}
        </section>
      ))}
    </fieldset>
  )
}
