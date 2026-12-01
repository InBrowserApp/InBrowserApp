import { useId, useState } from "react"

import Decimal from "decimal.js"

import { parseDecimalText } from "@workspace/localized-number"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"

import { formatDiagonal, formatMetric } from "./core/format"
import { calculateScreen, convertLength, lengthUnits } from "./core/screen"
import type { LengthUnit } from "./core/screen"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

const presets = [
  [1920, 1080],
  [2560, 1440],
  [3840, 2160],
] as const
const resolutionFields = ["horizontalResolution", "verticalResolution"] as const

function readPositive(input: string, lang: string, whole = false) {
  const parsed = parseDecimalText(input, lang)
  if (parsed.kind !== "valid") return parsed

  const value = new Decimal(parsed.value)
  if (
    value.lte(0) ||
    (whole && (!value.isInteger() || value.gt(Number.MAX_SAFE_INTEGER)))
  ) {
    return { kind: "invalid" as const }
  }
  return { kind: "valid" as const, value }
}

export default function ScreenSizePpiCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const formatInput = new Intl.NumberFormat(lang, { useGrouping: false })
  const [resolution, setResolution] = useState(() => ({
    horizontalResolution: formatInput.format(2560),
    verticalResolution: formatInput.format(1440),
  }))
  const [unit, setUnit] = useState<LengthUnit>("inch")
  const [diagonal, setDiagonal] = useState<{ text: string; unit: LengthUnit }>(
    () => ({
      text: formatInput.format(27),
      unit: "inch",
    })
  )
  const horizontal = readPositive(resolution.horizontalResolution, lang, true)
  const vertical = readPositive(resolution.verticalResolution, lang, true)
  const pixels =
    horizontal.kind === "valid" && vertical.kind === "valid"
      ? {
          width: horizontal.value.toNumber(),
          height: vertical.value.toNumber(),
        }
      : null
  const size = readPositive(diagonal.text, lang)
  const converted =
    size.kind === "valid" && diagonal.unit !== unit
      ? formatDiagonal(convertLength(size.value, diagonal.unit, unit), lang)
      : diagonal.text
  const result =
    pixels && size.kind === "valid"
      ? calculateScreen(pixels.width, pixels.height, size.value, diagonal.unit)
      : null
  const formatDimension = (value: Decimal, displayUnit: LengthUnit) =>
    formatMetric(
      convertLength(value, "inch", displayUnit),
      lang,
      2,
      displayUnit
    )
  const secondaryUnit = unit === "inch" ? "centimeter" : "inch"
  const unitLabels = { inch: messages.inches, centimeter: messages.centimeters }
  const resolutionInputs = {
    horizontalResolution: horizontal,
    verticalResolution: vertical,
  }
  const diagonalId = id + "-diagonal"
  const diagonalUnitId = diagonalId + "-unit"
  const diagonalError = size.kind === "invalid"

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-6">
        <div className="grid grid-cols-2 gap-3">
          {resolutionFields.map((key) => {
            const fieldId = id + "-" + key
            const error = resolutionInputs[key].kind === "invalid"
            return (
              <div
                key={key}
                className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2"
              >
                <Label
                  className="leading-snug [overflow-wrap:anywhere]"
                  htmlFor={fieldId}
                >
                  {messages[key]}
                </Label>
                <div className="grid content-start gap-2">
                  <Input
                    id={fieldId}
                    className="h-11"
                    dir="ltr"
                    inputMode="numeric"
                    value={resolution[key]}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? fieldId + "-error" : undefined}
                    onChange={(event) => {
                      const value = event.currentTarget.value
                      setResolution((previous) => ({
                        ...previous,
                        [key]: value,
                      }))
                    }}
                  />
                  {error && (
                    <p
                      id={fieldId + "-error"}
                      className="text-sm [overflow-wrap:anywhere] text-destructive"
                    >
                      {messages.resolutionError}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm text-muted-foreground">
            {messages.commonResolutions}
          </legend>
          <div className="flex flex-wrap gap-2">
            {presets.map(([width, height]) => {
              const selected =
                pixels?.width === width && pixels.height === height
              return (
                <Button
                  key={width}
                  type="button"
                  variant={selected ? "secondary" : "outline"}
                  aria-pressed={selected}
                  className="min-h-11 max-w-full px-2"
                  onClick={() =>
                    setResolution({
                      horizontalResolution: formatInput.format(width),
                      verticalResolution: formatInput.format(height),
                    })
                  }
                >
                  <bdi dir="ltr">
                    {formatInput.format(width)} × {formatInput.format(height)}
                  </bdi>
                </Button>
              )
            })}
          </div>
        </fieldset>
        <div className="grid gap-2 border-t pt-4">
          <Label htmlFor={diagonalId}>{messages.diagonal}</Label>
          <span className="sr-only" id={diagonalUnitId}>
            {unitLabels[unit]}
          </span>
          <Input
            id={diagonalId}
            className="h-11"
            dir="ltr"
            inputMode="decimal"
            value={converted}
            aria-invalid={diagonalError ? true : undefined}
            aria-describedby={
              diagonalUnitId +
              (diagonalError ? " " + diagonalId + "-error" : "")
            }
            onChange={(event) =>
              setDiagonal({ text: event.currentTarget.value, unit })
            }
          />
          {diagonalError && (
            <p id={diagonalId + "-error"} className="text-sm text-destructive">
              {messages.diagonalError}
            </p>
          )}
          <fieldset className="min-w-0">
            <legend className="sr-only">{messages.diagonalUnit}</legend>
            <div className="flex flex-wrap gap-2">
              {lengthUnits.map((option) => (
                <label
                  key={option}
                  className="flex min-h-11 min-w-0 cursor-pointer items-center gap-2 rounded-lg border border-input px-2.5 py-2 text-sm leading-snug has-checked:border-foreground/40 has-checked:bg-muted/60"
                >
                  <input
                    type="radio"
                    name={id + "-unit"}
                    checked={unit === option}
                    className="size-4 shrink-0 accent-foreground"
                    onChange={() => setUnit(option)}
                  />
                  {unitLabels[option]}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
      <div
        className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-6"
        role="status"
        aria-atomic="true"
      >
        <div className="grid gap-1">
          <p className="text-sm text-muted-foreground">
            {messages.pixelDensity}
          </p>
          <p className="font-heading text-4xl font-semibold [overflow-wrap:anywhere] tabular-nums">
            {result ? (
              <bdi dir="ltr">
                {formatMetric(result.ppi, lang, 2)}{" "}
                <span className="text-lg font-medium">PPI</span>
              </bdi>
            ) : (
              "—"
            )}
          </p>
        </div>
        {result ? (
          <dl className="grid grid-cols-2 gap-x-3 gap-y-4 border-t pt-4 sm:gap-x-4">
            {[
              { label: messages.screenWidth, value: result.width },
              { label: messages.screenHeight, value: result.height },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1"
              >
                <dt className="text-sm [overflow-wrap:anywhere] text-muted-foreground">
                  {label}
                </dt>
                <dd className="font-semibold [overflow-wrap:anywhere] tabular-nums">
                  <bdi>{formatDimension(value, unit)}</bdi>
                </dd>
                <dd className="text-sm [overflow-wrap:anywhere] text-muted-foreground tabular-nums">
                  <bdi>{formatDimension(value, secondaryUnit)}</bdi>
                </dd>
              </div>
            ))}
            <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1">
              <dt className="text-sm [overflow-wrap:anywhere] text-muted-foreground">
                {messages.aspectRatio}
              </dt>
              <dd className="font-semibold [overflow-wrap:anywhere] tabular-nums">
                <bdi dir="ltr">
                  {result.aspectRatio
                    .map((value) => formatInput.format(value))
                    .join(":")}
                </bdi>
              </dd>
            </div>
            <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1">
              <dt className="text-sm [overflow-wrap:anywhere] text-muted-foreground">
                {messages.pixelPitch}
              </dt>
              <dd className="font-semibold [overflow-wrap:anywhere] tabular-nums">
                <bdi>
                  {formatMetric(result.pixelPitch, lang, 4, "millimeter")}
                </bdi>
              </dd>
            </div>
          </dl>
        ) : (
          <p className="text-sm text-muted-foreground">
            {messages.emptyResult}
          </p>
        )}
      </div>
    </div>
  )
}
