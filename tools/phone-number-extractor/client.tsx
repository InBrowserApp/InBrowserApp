import { useEffect, useId, useState } from "react"
import {
  getCountries,
  getCountryCallingCode,
  type CountryCode,
} from "libphonenumber-js/min"
import { TextExtractor } from "@workspace/ui/components/tool/text-extractor"
import { extractPhones } from "./core/extract"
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

export default function PhoneNumberExtractor({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [region, setRegion] = useState<CountryCode | "">("")
  // Region labels and sort order depend on the browser's locale data.
  const [options, setOptions] = useState<ReturnType<typeof regionOptions>>([])
  useEffect(() => setOptions(regionOptions(lang)), [lang])
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 [overflow-wrap:anywhere]">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <label className="text-sm font-medium" htmlFor={id}>
          {m.region}
        </label>
        <select
          className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base sm:w-80 dark:scheme-dark"
          id={id}
          disabled={!options.length}
          value={region}
          onChange={(e) => setRegion(e.currentTarget.value as CountryCode | "")}
        >
          <option value="">{m.international}</option>
          {options.map(({ code, label, prefix }) => (
            <option key={code} value={code}>
              {label} {"\u2066(+" + prefix + ")\u2069"}
            </option>
          ))}
        </select>
      </div>
      <TextExtractor
        lang={lang}
        messages={m}
        inputLimit={{ length: 50000, message: m.limit }}
        extract={(text) => extractPhones(text, region || undefined)}
        filename="phone-numbers.txt"
      />
    </div>
  )
}
