import { useId, useState, useEffect } from "react"
import { normalizePair } from "@workspace/ui/lib/coordinate-pair"
import { BearingCompass } from "@workspace/ui/components/tool/bearing-compass"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { convert, decode, looksLikeLocator, path } from "./locator"
import type english from "./messages/en.json"
export type Messages = typeof english
const sample = { input: "41.7148, -72.727", other: "IO91wm" }
const blank = { input: "", other: "" }
function formatDistance(km: number, lang: string) {
  const meters = km < 1
  return (
    (meters ? km * 1000 : km).toLocaleString(lang, {
      maximumFractionDigits: 2,
    }) + (meters ? " m" : " km")
  )
}
export default function MaidenheadLocator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [inputs, setInputs] = useState(blank)
  const [length, setLength] = useState(6)
  const filled = inputs.input || inputs.other
  const output = convert(inputs.input, length)
  const result = typeof output === "string" ? null : output
  const other = decode(inputs.other)
  const route = result && other && path(result, other)
  function field(key: keyof typeof sample, hint: string, error: string | null) {
    return (
      <div className="grid min-w-0 gap-1.5">
        <label htmlFor={id + key} className="text-sm font-medium">
          {m[key]}
        </label>
        <Input
          className="h-11 md:text-base"
          id={id + key}
          dir="ltr"
          autoCapitalize="off"
          autoComplete="off"
          spellCheck={false}
          placeholder={sample[key]}
          aria-invalid={!!error}
          aria-describedby={id + key + "help"}
          value={inputs[key]}
          onChange={(e) =>
            setInputs({ ...inputs, [key]: normalizePair(e.target.value) })
          }
        />
        <div className="grid gap-1 text-sm" id={id + key + "help"}>
          {error ? (
            <p role="alert" className="text-destructive">
              {error}
            </p>
          ) : (
            <p className="text-muted-foreground">{hint}</p>
          )}
        </div>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        {field("input", m.hint, typeof output === "string" ? m[output] : null)}
        {!looksLikeLocator(inputs.input) && (
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {m.precision}
            <select
              className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
            >
              {[2, 4, 6, 8].map((n) => (
                <option value={n} key={n}>
                  {m.characters.replace("{n}", n.toLocaleString(lang))}
                </option>
              ))}
            </select>
          </label>
        )}
        {field(
          "other",
          m.otherHint,
          inputs.other.trim() && !other ? m.invalidCode : null
        )}
        <Button
          variant="outline"
          className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal"
          onClick={() => {
            setInputs(filled ? blank : sample)
            if (!filled) setLength(6)
            document.getElementById(id + "input")?.focus()
          }}
        >
          {filled ? (
            <>
              <Eraser />
              {m.clear}
            </>
          ) : (
            <>
              <BookOpen />
              {m.example}
            </>
          )}
        </Button>
      </fieldset>
      <section
        aria-live="polite"
        className="grid min-w-0 gap-3 rounded-xl border bg-muted/30 p-4 sm:p-5"
      >
        {result ? (
          <div className="grid min-w-0 gap-3 tabular-nums">
            {(["locator", "center", "sw", "ne"] as const).map((key) => (
              <div
                key={key}
                className="flex min-w-0 items-center justify-between gap-2 border-b pb-3 last:border-0 last:pb-0"
              >
                <dl className="min-w-0">
                  <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                  <dd>
                    <bdi
                      dir="ltr"
                      className={
                        key === "locator"
                          ? "font-mono text-xl font-semibold"
                          : "font-medium"
                      }
                    >
                      {result[key]}
                    </bdi>
                  </dd>
                </dl>
                <ToolCopyButton
                  key={result[key]}
                  value={result[key]}
                  size="icon-sm"
                  className="size-11 shrink-0 sm:size-9"
                  ariaLabel={m.copy + " · " + m[key]}
                  copyLabel={m.copy}
                  copiedLabel={m.copied}
                  failedLabel={m.failed}
                />
              </div>
            ))}
            {route && (
              <div className="grid items-center gap-2 sm:grid-cols-[1fr_auto]">
                <dl className="grid gap-1">
                  <dt className="text-sm text-muted-foreground">
                    {m.distance}
                  </dt>
                  <dd className="font-medium">
                    <bdi dir="ltr">{formatDistance(route.km, lang)}</bdi>
                  </dd>
                  {route.bearing === undefined ? (
                    <dd className="text-sm">{m.same}</dd>
                  ) : (
                    <>
                      <dt className="text-sm text-muted-foreground">
                        {m.bearing}
                      </dt>
                      <dd className="font-medium">
                        <bdi dir="ltr">
                          {(
                            Number(route.bearing.toFixed(2)) % 360
                          ).toLocaleString(lang)}
                          °
                        </bdi>
                      </dd>
                      {route.multiple && (
                        <dd className="text-sm">{m.multiple}</dd>
                      )}
                    </>
                  )}
                </dl>
                {route.bearing !== undefined && (
                  <div className="sm:w-36">
                    <BearingCompass angle={route.bearing} />
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{m.prompt}</p>
        )}
      </section>
    </div>
  )
}
