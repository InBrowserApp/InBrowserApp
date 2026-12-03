import { PrintReportButton } from "@workspace/ui/components/tool/print-report-button"
import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Download,
  LayoutGrid,
  RotateCcw,
  RotateCw,
  Volleyball,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { cn } from "@workspace/ui/lib/utils"
import {
  COURT_ROWS,
  EMPTY_LINEUP,
  POSITIONS,
  createRotations,
  nextRotation,
} from "./core/rotation"
import type { Position, Rotation } from "./core/rotation"
import type { Messages } from "./messages"
import { paintRotations } from "./render"

function Court({
  rotation,
  messages: m,
}: {
  rotation: Rotation
  messages: Messages
}) {
  return (
    <div
      role="group"
      aria-label={m.rotation.replace("{rotation}", String(rotation.number))}
      dir="ltr"
      className="overflow-hidden rounded-xl border border-[#18344a] bg-[#f4cf9b] text-[#18344a]"
    >
      <div
        dir="auto"
        className="bg-[#18344a] px-2 py-1.5 text-center text-sm font-semibold text-white"
      >
        {m.net}
      </div>
      {COURT_ROWS.map(({ row, positions }) => (
        <div
          key={row}
          className={cn(
            "grid gap-2 px-2 py-3 sm:gap-3 sm:px-3 sm:py-4",
            row === "front"
              ? "border-b border-[#18344a]"
              : "pt-4 pb-6 sm:pt-5 sm:pb-8"
          )}
        >
          <p dir="auto" className="px-1 text-center text-xs font-medium">
            {m[row]}
          </p>
          <ul
            role="list"
            aria-label={m[row]}
            className="grid grid-cols-3 gap-1.5 sm:gap-2.5"
          >
            {positions.map((position) => {
              const name = rotation.players[position - 1]!
              return (
                <li
                  key={position}
                  data-position={position}
                  className={cn(
                    "grid min-h-16 min-w-0 grid-cols-[minmax(0,1fr)] content-center gap-1 rounded-lg border border-[#18344a]/30 bg-[#fffaf0] p-1.5 text-center sm:min-h-21 sm:p-2",
                    position === 1 &&
                      "border-[#18344a] bg-[#ffe09a] ring-1 ring-[#18344a]"
                  )}
                  aria-label={`${m.position.replace("{position}", String(position))} · ${name}${position === 1 ? ` · ${m.server}` : ""}`}
                >
                  <span
                    className="inline-flex items-center justify-center gap-1 text-xs font-medium"
                    aria-hidden="true"
                  >
                    {position}
                    {position === 1 && <Volleyball className="size-3.5" />}
                  </span>
                  <strong
                    dir="auto"
                    title={name}
                    className="max-w-full truncate text-sm font-semibold sm:text-base"
                  >
                    {name}
                  </strong>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default function VolleyballRotationDiagram({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [lineup, setLineup] = useState(EMPTY_LINEUP)
  const [active, setActive] = useState<Position>(1)
  const [error, setError] = useState(false)
  const id = useId()
  const rotations = createRotations(lineup)
  const rotation = rotations[active - 1]!
  const rotationLabel = m.rotation.replace("{rotation}", String(active))

  function download(all: boolean) {
    setError(false)
    const canvas = document.createElement("canvas")
    const direction = lang === "ar" || lang === "he" ? "rtl" : "ltr"
    if (!paintRotations(canvas, all ? rotations : [rotation], m, direction)) {
      setError(true)
      return
    }
    canvas.toBlob((blob) => {
      if (blob)
        downloadBlob(
          blob,
          all ? "volleyball-rotations.png" : `volleyball-rotation-${active}.png`
        )
      else setError(true)
    }, "image/png")
  }

  return (
    <div className="grid min-w-0 items-start gap-5 rounded-2xl border bg-card p-3 shadow-sm sm:p-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-6 lg:gap-y-3">
      <div className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold">{rotationLabel}</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-9"
            onClick={() => setActive(nextRotation(active))}
          >
            <RotateCw aria-hidden="true" />
            {m.next}
          </Button>
        </div>
        <div
          className="grid grid-cols-6 gap-1.5 sm:gap-2"
          role="group"
          aria-label={m.rotations}
          dir="ltr"
        >
          {POSITIONS.map((number) => (
            <Button
              key={number}
              type="button"
              size="sm"
              className="min-h-9"
              aria-label={m.rotation.replace("{rotation}", String(number))}
              aria-pressed={active === number}
              variant={active === number ? "default" : "outline"}
              onClick={() => setActive(number)}
            >
              {number}
            </Button>
          ))}
        </div>
        <Court rotation={rotation} messages={m} />
        <p className="flex min-w-0 items-center gap-2 text-sm" role="status">
          <span className="sr-only">{rotationLabel}. </span>
          <Volleyball
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground"
          />
          <span className="shrink-0 text-muted-foreground">{m.server}</span>
          <strong
            dir="auto"
            title={rotation.players[0]}
            className="min-w-0 truncate font-semibold"
          >
            {rotation.players[0]}
          </strong>
        </p>
      </div>
      <fieldset
        className="grid min-w-0 gap-3 lg:col-start-2 lg:row-span-2 lg:row-start-1"
        aria-describedby={`${id}-lineup`}
      >
        <legend className="mb-1 text-base font-semibold">{m.lineup}</legend>
        <p id={`${id}-lineup`} className="text-sm text-muted-foreground">
          {m.lineupHint}
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {POSITIONS.map((position) => (
            <div key={position} className="grid min-w-0 gap-1.5">
              <Label htmlFor={`${id}-${position}`}>
                {m.position.replace("{position}", String(position))}
              </Label>
              <Input
                id={`${id}-${position}`}
                dir="auto"
                className="min-w-0"
                placeholder={`#${position}`}
                value={lineup[position]}
                onChange={(event) => {
                  const name = event.currentTarget.value
                  setLineup((previous) => ({ ...previous, [position]: name }))
                }}
              />
            </div>
          ))}
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          disabled={Object.values(lineup).every((value) => !value)}
          onClick={() => setLineup(EMPTY_LINEUP)}
        >
          <RotateCcw aria-hidden="true" />
          {m.clear}
        </Button>
      </fieldset>
      <div className="grid min-w-0 gap-3 lg:col-start-1 lg:row-start-2">
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            className="h-auto min-h-9 max-w-full py-2 whitespace-normal"
            size="sm"
            onClick={() => download(false)}
          >
            <Download aria-hidden="true" />
            {m.currentPng}
          </Button>
          <Button
            type="button"
            className="h-auto min-h-9 max-w-full py-2 whitespace-normal"
            size="sm"
            variant="outline"
            onClick={() => download(true)}
          >
            <LayoutGrid aria-hidden="true" />
            {m.allPng}
          </Button>
          <PrintReportButton label={m.printReport}>
            <h1 className="mb-3 text-xl font-semibold">{m.rotations}</h1>
            <div className="grid grid-cols-2 gap-3 [print-color-adjust:exact] print:[&_li]:min-h-10 print:[&_li]:p-1 print:[&_strong]:overflow-visible print:[&_strong]:wrap-anywhere print:[&_strong]:whitespace-normal">
              {rotations.map((item) => (
                <section key={item.number} className="break-inside-avoid">
                  <h2 className="mb-1 font-semibold">
                    {m.rotation.replace("{rotation}", String(item.number))}
                  </h2>
                  <Court rotation={item} messages={m} />
                </section>
              ))}
            </div>
          </PrintReportButton>
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {m.exportError}
          </p>
        )}
      </div>
    </div>
  )
}
