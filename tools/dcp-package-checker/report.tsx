import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Check, TriangleAlert } from "@workspace/ui/icons"

import type { PackageReport } from "./inspect"
import type { Composition } from "./manifests"
import type messages from "./messages/en.json"

function runtime(seconds: number) {
  const total = Math.round(seconds * 1000)
  const whole = Math.floor(total / 1000)
  const two = (value: number) => String(value).padStart(2, "0")
  const fraction = total % 1000
  return `${two(Math.floor(whole / 3600))}:${two(Math.floor(whole / 60) % 60)}:${two(whole % 60)}${fraction ? "." + String(fraction).padStart(3, "0") : ""}`
}

function languageName(code: string, names: Intl.DisplayNames) {
  try {
    return names.of(code) ?? code
  } catch {
    return code
  }
}

export function CompositionCard({
  compositions,
  index,
  change,
  lang,
  m,
}: {
  compositions: Composition[]
  index: number
  change: (index: number) => void
  lang: string
  m: typeof messages
}) {
  const item = compositions[index]!
  const names = new Intl.DisplayNames(lang, { type: "language" })
  const number = new Intl.NumberFormat(lang)
  const summary = [
    [m.runtime, item.runtime === undefined ? m.unknown : runtime(item.runtime)],
    [m.reels, number.format(item.reels)],
    [
      m.audioLanguages,
      item.languages.map((code) => languageName(code, names)).join(" · ") ||
        m.unknown,
    ],
    [m.format, item.standard || m.unknown],
  ]
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            {m.composition}
          </h2>
          {compositions.length > 1 && (
            <select
              aria-label={m.composition}
              className="min-h-10 max-w-full min-w-0 rounded-md border bg-background px-2 text-sm"
              value={index}
              onChange={(event) => change(Number(event.currentTarget.value))}
            >
              {compositions.map((item, i) => (
                <option key={i} value={i}>
                  {item.title || m.untitled} · {item.source}
                </option>
              ))}
            </select>
          )}
        </div>
        <h3 className="text-lg font-semibold wrap-anywhere">
          <bdi>{item.title || m.untitled}</bdi>
        </h3>
        <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {summary.map(([label, content]) => (
            <div className="min-w-0 rounded-md bg-muted/60 p-3" key={label}>
              <dt className="text-xs wrap-anywhere text-muted-foreground">
                {label}
              </dt>
              <dd className="mt-1 text-sm font-medium wrap-anywhere tabular-nums">
                <bdi>{content}</bdi>
              </dd>
            </div>
          ))}
        </dl>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}

export function FolderReport({
  report,
  lang,
  m,
}: {
  report: PackageReport
  lang: string
  m: typeof messages
}) {
  const number = new Intl.NumberFormat(lang)
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold">{m.folderCheck}</h2>
          <p className="text-sm text-muted-foreground">
            {m.fileCount.replace("{count}", number.format(report.checked))}
          </p>
        </div>
        {report.findings.length ? (
          <div className="grid gap-2">
            <h3 className="flex items-center gap-2 text-sm font-medium">
              <TriangleAlert aria-hidden="true" className="size-4 shrink-0" />
              {m.findings}
            </h3>
            <ul className="divide-y rounded-md border text-sm">
              {report.findings.map(({ code, reference }) => (
                <li
                  key={`${code}|${reference ?? ""}`}
                  className="space-y-0.5 px-3 py-2"
                >
                  <p>{m[code]}</p>
                  {reference && (
                    <bdi
                      dir="ltr"
                      className="block font-mono text-xs wrap-anywhere text-muted-foreground"
                    >
                      {reference}
                    </bdi>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="flex items-center gap-2 rounded-md bg-muted/60 px-3 py-2 text-sm">
            <Check aria-hidden="true" className="size-4 shrink-0" />
            {m.complete}
          </p>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
