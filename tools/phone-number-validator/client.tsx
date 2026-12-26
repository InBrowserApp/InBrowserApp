import { useEffect, useId, useRef, useState } from "react"
import {
  getCountries,
  getCountryCallingCode,
  type CountryCode,
} from "libphonenumber-js/max"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Check, Eraser } from "@workspace/ui/icons"
import { checkPhone } from "./core/phone"
import type english from "./messages/en.json"

export type Messages = typeof english
function regionOptions(lang: string) {
  const names = new Intl.DisplayNames(lang, { type: "region" })
  const collator = new Intl.Collator(lang)
  return getCountries()
    .map((code) => ({
      code,
      label: names.of(code)!,
      prefix: getCountryCallingCode(code),
    }))
    .sort((a, b) => collator.compare(a.label, b.label))
}

const example = "+44 20 7946 0958"
const panel = "grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
export default function PhoneNumberValidator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState("")
  const [region, setRegion] = useState<CountryCode | "">("")
  const [options, setOptions] = useState<ReturnType<typeof regionOptions>>([])
  useEffect(() => setOptions(regionOptions(lang)), [lang])
  const { result, error } = checkPhone(text, region || undefined)
  const country =
    result?.country && options.find((item) => item.code === result.country)
  const rows = result
    ? ([
        ["E.164", result.e164],
        [m.international, result.international],
        [m.national, result.national],
        [m.extension, result.extension],
        [m.link, result.link],
      ] as const)
    : []
  const empty = !result && !error
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="font-medium" htmlFor={id}>
            {m.phone}
          </label>
          <Button
            size="sm"
            className="h-auto min-h-9 whitespace-normal"
            variant={empty ? "outline" : "ghost"}
            onClick={() => {
              setText(empty ? example : "")
              input.current!.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          ref={input}
          id={id}
          dir="ltr"
          inputMode="tel"
          autoComplete="off"
          spellCheck={false}
          value={text}
          placeholder={example}
          onChange={(e) => setText(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={id + "hint" + (error ? " " + id + "error" : "")}
          className="field-sizing-fixed h-20 tabular-nums"
        />
        <p
          id={id + "error"}
          aria-live="polite"
          className="text-sm text-destructive empty:sr-only"
        >
          {error && m[error]}
        </p>
        <label className="text-sm font-medium" htmlFor={id + "region"}>
          {m.region}
        </label>
        <select
          id={id + "region"}
          className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
          value={region}
          disabled={!options.length}
          onChange={(e) => setRegion(e.currentTarget.value as CountryCode | "")}
        >
          <option value="">{m.internationalOnly}</option>
          {options.map(({ code, label, prefix }) => (
            <option key={code} value={code}>
              {label} {"\u2066(+" + prefix + ")\u2069"}
            </option>
          ))}
        </select>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </section>
      <section className={panel}>
        <h2 className="font-medium">{m.formats}</h2>
        <div aria-live="polite">
          {result ? (
            <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
              <Check className="size-4" />
              {m.valid}
              <span className="text-muted-foreground">
                {country?.label} <bdi dir="ltr">{result.prefix}</bdi>
              </span>
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              {error ? "—" : m.empty}
            </p>
          )}
        </div>
        {result && (
          <dl className="divide-y">
            {rows.map(
              ([label, value]) =>
                value && (
                  <div
                    key={label}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 py-2 first:pt-0"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="font-medium tabular-nums">
                      <bdi dir="ltr">{value}</bdi>
                    </dd>
                    <dd className="col-start-2 row-span-2 row-start-1">
                      <ToolCopyButton
                        key={value}
                        size="icon-sm"
                        variant="ghost"
                        className="size-10"
                        value={value}
                        copyLabel={m.copy}
                        copiedLabel={m.copied}
                        failedLabel={m.failed}
                        ariaLabel={m.copy + " · " + label}
                      />
                    </dd>
                  </div>
                )
            )}
          </dl>
        )}
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
