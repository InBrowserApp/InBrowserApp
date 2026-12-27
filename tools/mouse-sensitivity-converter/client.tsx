import { useState, useId, useEffect } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  yaw,
  type Field,
  type Inputs,
  type Source,
} from "./sensitivity"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function MouseSensitivityConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const example: Inputs = {
    source: "VALORANT",
    sensitivity: (0.33).toLocaleString(lang),
    dpi: "800",
    target: "",
    distance: "",
    desired: "",
  }
  const [input, set] = useState(example)
  const measured = input.source === "measured"
  const { errors, travel, settings } = calculate(input, lang)
  function field(key: Field) {
    const invalid = errors.has(key)
    return (
      <div className="grid min-w-0 gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <Input
          id={id + key}
          dir={input[key] ? "ltr" : undefined}
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          inputMode="decimal"
          value={input[key]}
          placeholder={key === "target" ? m.same : undefined}
          onChange={(e) =>
            set({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={invalid}
          aria-describedby={invalid ? id + key + "error" : undefined}
        />
        {invalid && (
          <p
            role="alert"
            id={id + key + "error"}
            className="text-sm text-destructive"
          >
            {m.positive}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.source}
          <select
            className="h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
            value={input.source}
            onChange={(e) => {
              const source = e.target.value as Source
              const desired =
                source === "measured" && !input.desired
                  ? input.target.trim() || input.dpi
                  : input.desired
              set({ ...input, source, desired })
            }}
          >
            {Object.keys(yaw).map((game) => (
              <option key={game}>{game}</option>
            ))}
            <option value="measured">{m.measured}</option>
          </select>
        </label>
        {field(measured ? "distance" : "sensitivity")}
        {field(measured ? "desired" : "dpi")}
        {!measured && field("target")}
        <Button
          variant="outline"
          className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal"
          onClick={() => set(example)}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </fieldset>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <div aria-live="polite">
          {travel ? (
            <>
              <h2 className="text-sm text-muted-foreground">{m.travel}</h2>
              <strong className="text-2xl tabular-nums">
                <bdi dir="ltr">{travel} cm</bdi>
              </strong>
            </>
          ) : (
            <p>{m.missing}</p>
          )}
        </div>
        {settings && (
          <>
            <h2 className="font-semibold">{m.results}</h2>
            <dl className="divide-y">
              {settings.map(({ game, display, copy }) => (
                <div
                  key={game}
                  className="flex flex-wrap items-center justify-between gap-x-2 py-1.5"
                >
                  <dt>
                    <bdi>{game}</bdi>
                  </dt>
                  <dd className="ms-auto flex min-w-0 items-center gap-2 font-medium tabular-nums">
                    <bdi dir="ltr">{display}</bdi>
                    <ToolCopyButton
                      key={copy}
                      disabled={!ready}
                      value={copy}
                      size="icon-sm"
                      className="size-11 shrink-0 sm:size-9"
                      ariaLabel={m.copy + " · " + game}
                      copyLabel={m.copy}
                      copiedLabel={m.copied}
                      failedLabel={m.failed}
                    />
                  </dd>
                </div>
              ))}
            </dl>
          </>
        )}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </section>
    </div>
  )
}
