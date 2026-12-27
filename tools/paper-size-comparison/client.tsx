import { useState, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { ArrowLeftRight } from "@workspace/ui/icons"
import { fit, sizes, type Paper, type Dimensions } from "./paper"
import type english from "./messages/en.json"
export type Messages = typeof english

const line = {
  original: "border-blue-600 dark:border-blue-400",
  target: "border-dashed border-orange-600 dark:border-orange-400",
}
const action = "h-auto min-h-11 min-w-0 max-w-full whitespace-normal"

function Overlay({ page, target }: { page: Dimensions; target: Dimensions }) {
  const width = Math.max(page[0], target[0])
  const height = Math.max(page[1], target[1])
  function outline([w, h]: Dimensions, original: boolean) {
    return (
      <rect
        x={(width - w) / 2}
        y={(height - h) / 2}
        width={w}
        height={h}
        className={
          original
            ? "fill-blue-500/15 stroke-blue-600 dark:stroke-blue-400"
            : "fill-orange-400/10 stroke-orange-600 dark:stroke-orange-400"
        }
        strokeDasharray={original ? undefined : "7 5"}
        strokeWidth={original ? 2 : 3}
        vectorEffect="non-scaling-stroke"
      />
    )
  }
  return (
    <svg
      aria-hidden="true"
      className="h-60 w-full overflow-visible sm:h-72"
      viewBox={`0 0 ${width} ${height}`}
    >
      {outline(page, true)}
      {outline(target, false)}
    </svg>
  )
}
export default function PaperSizeComparison({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [original, setOriginal] = useState<Paper>("A4")
  const [target, setTarget] = useState<Paper>("US Letter")
  const [preview, setPreview] = useState(false)
  const { factor, scaled } = fit(sizes[original], sizes[target])
  const percent = factor.toLocaleString(lang, {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const number = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 2,
    useGrouping: false,
  })
  function dimensions([w, h]: Dimensions) {
    const pair = (unit: number) =>
      number.format(w / unit) + " × " + number.format(h / unit)
    return [pair(1) + " mm", pair(25.4) + " in"] as const
  }
  const pageSize = dimensions(sizes[original]),
    paperSize = dimensions(sizes[target]),
    fittedSize = dimensions(scaled)
  const summary = [
    [m.original, original + " · " + pageSize.join(" · ")],
    [m.target, target + " · " + paperSize.join(" · ")],
    [m.scale, percent],
    [m.scaled, fittedSize.join(" · ")],
  ]
    .map(
      ([label, value]) =>
        label +
        " · " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
    .join("\n")
  function measurement([mm, inches]: readonly [string, string]) {
    return (
      <bdi dir="ltr" className="text-sm tabular-nums">
        <span className="inline-block">{mm}</span> ·{" "}
        <span className="inline-block">{inches}</span>
      </bdi>
    )
  }
  function marker(key: keyof typeof line, label: string) {
    return (
      <span className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className={"w-6 shrink-0 border-t-2 " + line[key]}
        />
        <bdi>{label}</bdi>
      </span>
    )
  }
  function picker(
    key: keyof typeof line,
    name: Paper,
    change: (paper: Paper) => void
  ) {
    return (
      <div className="grid min-w-0 gap-1.5">
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {marker(key, m[key])}
          <select
            value={name}
            onChange={(e) => change(e.target.value as Paper)}
            className="h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
          >
            {Object.keys(sizes).map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        {measurement(key === "original" ? pageSize : paperSize)}
      </div>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere] lg:grid-cols-2"
    >
      <div className="grid min-w-0 content-start gap-3 rounded-xl border p-4 sm:p-5">
        {picker("original", original, setOriginal)}
        <Button
          className={action + " justify-self-center"}
          variant="outline"
          onClick={() => {
            setOriginal(target)
            setTarget(original)
          }}
        >
          <ArrowLeftRight className="rotate-90" />
          {m.swap}
        </Button>
        {picker("target", target, setTarget)}
        <div role="status" className="grid gap-1 border-t pt-3 tabular-nums">
          <h2 className="text-sm font-medium">{m.scale}</h2>
          <strong className="text-3xl">
            <bdi dir="ltr">{percent}</bdi>
          </strong>
          <div className="text-sm">
            {m.scaled} · {measurement(fittedSize)}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <ToolCopyButton
          key={summary}
          value={summary}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className={action + " justify-self-start"}
        />
      </div>
      <div className="grid min-w-0 content-center gap-5 rounded-xl border bg-muted/30 p-4 sm:p-5">
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm font-medium">
          {marker("original", preview ? original + " · " + percent : original)}
          {marker("target", target)}
        </div>
        <Overlay
          page={preview ? scaled : sizes[original]}
          target={sizes[target]}
        />
        <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
          {[false, true].map((mode) => (
            <Button
              key={String(mode)}
              className={action}
              aria-pressed={mode === preview}
              variant={mode === preview ? "default" : "outline"}
              onClick={() => setPreview(mode)}
            >
              {mode ? m.preview : m.compare}
            </Button>
          ))}
        </div>
      </div>
    </fieldset>
  )
}
