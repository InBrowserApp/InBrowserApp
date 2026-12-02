import { useId, useState, type ReactNode } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Download } from "@workspace/ui/icons"
import {
  pointsPerUnit,
  type Orientation,
  type PaperSize,
  type Settings,
  type Unit,
} from "./core/layout"
import type { Messages } from "./types"

export function useResizeOptions() {
  const [paper, setPaper] = useState<PaperSize>("A4")
  const [orientation, setOrientation] = useState<Orientation>(
    "originalOrientation"
  )
  const [unit, setUnit] = useState<Unit>("mm")
  const [width, setWidth] = useState("210")
  const [height, setHeight] = useState("297")
  const [scope, setScope] = useState<"allPages" | "currentPage">("allPages")
  const settings: Settings =
    paper === "custom"
      ? {
          paper,
          size: {
            width: Number(width) * pointsPerUnit[unit],
            height: Number(height) * pointsPerUnit[unit],
          },
        }
      : { paper, orientation }
  const displayUnit: Unit =
    paper === "custom"
      ? unit
      : paper === "letter" || paper === "legal"
        ? "in"
        : "mm"

  function changeUnit(next: Unit) {
    if (unit === next) return
    const factor = pointsPerUnit[unit] / pointsPerUnit[next]
    const convert = (value: string) =>
      value ? String(Number((Number(value) * factor).toFixed(4))) : value
    setWidth(convert(width))
    setHeight(convert(height))
    setUnit(next)
  }

  return {
    settings,
    paper,
    setPaper,
    orientation,
    setOrientation,
    unit,
    changeUnit,
    width,
    setWidth,
    height,
    setHeight,
    displayUnit,
    scope,
    setScope,
  }
}

export function ResizeOptions({
  options,
  messages,
  ready,
  busy,
  download,
}: {
  options: ReturnType<typeof useResizeOptions>
  messages: Messages
  ready: boolean
  busy: boolean
  download: () => void
}) {
  return (
    <Card className="min-w-0 gap-4 py-4">
      <CardHeader>
        <CardTitle>{messages.sizeSettings}</CardTitle>
      </CardHeader>
      <CardContent>
        <fieldset disabled={busy} className="flex min-w-0 flex-col gap-4">
          <Select
            label={messages.paperSize}
            value={options.paper}
            onChange={(value) => options.setPaper(value as PaperSize)}
          >
            <option value="A4">A4</option>
            <option value="letter">{messages.letter}</option>
            <option value="legal">{messages.legal}</option>
            <option value="A3">A3</option>
            <option value="A5">A5</option>
            <option value="custom">{messages.custom}</option>
          </Select>
          {options.paper === "custom" ? (
            <>
              <Select
                label={messages.units}
                value={options.unit}
                onChange={(value) => options.changeUnit(value as Unit)}
              >
                <option value="mm">{messages.millimeters}</option>
                <option value="in">{messages.inches}</option>
              </Select>
              <div className="grid grid-cols-2 gap-3">
                <Dimension
                  label={messages.width}
                  value={options.width}
                  onChange={options.setWidth}
                />
                <Dimension
                  label={messages.height}
                  value={options.height}
                  onChange={options.setHeight}
                />
              </div>
            </>
          ) : (
            <Select
              label={messages.orientation}
              value={options.orientation}
              onChange={(value) => options.setOrientation(value as Orientation)}
            >
              <option value="originalOrientation">
                {messages.originalOrientation}
              </option>
              <option value="portrait">{messages.portrait}</option>
              <option value="landscape">{messages.landscape}</option>
            </Select>
          )}
          <Select
            label={messages.applyTo}
            value={options.scope}
            onChange={(value) =>
              options.setScope(
                value === "currentPage" ? "currentPage" : "allPages"
              )
            }
          >
            <option value="allPages">{messages.allPages}</option>
            <option value="currentPage">{messages.currentPage}</option>
          </Select>
          <Button
            type="button"
            className="min-h-11 whitespace-normal"
            disabled={!ready || busy}
            onClick={download}
          >
            <Download data-icon="inline-start" aria-hidden="true" />
            {messages.download}
          </Button>
        </fieldset>
      </CardContent>
    </Card>
  )
}

function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  children: ReactNode
}) {
  const id = useId()
  return (
    <div className="grid gap-2 text-sm font-medium">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        className="h-10 w-full min-w-0 rounded-md border bg-background px-3 font-normal"
      >
        {children}
      </select>
    </div>
  )
}

function Dimension({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="grid min-w-0 gap-2 text-sm font-medium">
      {label}
      <Input
        type="number"
        inputMode="decimal"
        min="0"
        step="any"
        required
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        className="min-h-10 font-normal tabular-nums"
      />
    </label>
  )
}
