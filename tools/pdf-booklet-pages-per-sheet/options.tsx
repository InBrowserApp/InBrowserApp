import { useId, useMemo, useState, type ReactNode } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Download, LayoutGrid } from "@workspace/ui/icons"
import {
  pointsPerMillimeter,
  type Binding,
  type Orientation,
  type PageOrder,
  type PagesPerSheet,
  type Paper,
  type Settings,
} from "./core/layout"
import type { Messages } from "./types"

export function usePrintOptions() {
  const [mode, setMode] = useState<Settings["mode"]>("booklet")
  const [paper, setPaper] = useState<Paper>("A4")
  const [binding, setBinding] = useState<Binding>("leftBinding")
  const [orientation, setOrientation] = useState<Orientation>("landscape")
  const [pagesPerSheet, setPagesPerSheet] = useState<PagesPerSheet>(4)
  const [order, setOrder] = useState<PageOrder>("leftToRight")
  const [margin, setMargin] = useState("5")
  const settings = useMemo<Settings>(() => {
    const common = {
      paper,
      margin: Math.max(0, Number(margin) || 0) * pointsPerMillimeter,
    }
    return mode === "booklet"
      ? { ...common, mode, binding }
      : { ...common, mode, orientation, pagesPerSheet, order }
  }, [mode, paper, binding, orientation, pagesPerSheet, order, margin])
  return {
    mode,
    setMode,
    paper,
    setPaper,
    binding,
    setBinding,
    orientation,
    setOrientation,
    pagesPerSheet,
    setPagesPerSheet,
    order,
    setOrder,
    margin,
    setMargin,
    settings,
  }
}

export function PrintOptions({
  options,
  messages,
  valid,
  busy,
  download,
}: {
  options: ReturnType<typeof usePrintOptions>
  messages: Messages
  valid: boolean
  busy: boolean
  download: () => void
}) {
  const hint = useId()
  return (
    <Card className="min-w-0 gap-3 py-4">
      <CardHeader>
        <CardTitle>{messages.settings}</CardTitle>
      </CardHeader>
      <CardContent>
        <fieldset disabled={busy} className="flex min-w-0 flex-col gap-3">
          <div className="grid grid-cols-[minmax(min-content,2fr)_minmax(0,3fr)] gap-1 rounded-lg bg-muted p-1">
            {(
              [
                ["booklet", BookOpen],
                ["multiple", LayoutGrid],
              ] as const
            ).map(([mode, Icon]) => (
              <Button
                key={mode}
                type="button"
                variant={options.mode === mode ? "outline" : "ghost"}
                aria-pressed={options.mode === mode}
                onClick={() => options.setMode(mode)}
                className="h-auto min-h-11 px-1.5 leading-tight whitespace-normal"
              >
                <Icon aria-hidden="true" />
                <span className="min-w-0">{messages[mode]}</span>
              </Button>
            ))}
          </div>
          <Select
            label={messages.paperSize}
            value={options.paper}
            onChange={(value) => options.setPaper(value as Paper)}
          >
            <option value="A4">A4</option>
            <option value="letter">{messages.letter}</option>
            <option value="A3">A3</option>
          </Select>
          {options.mode === "booklet" ? (
            <Select
              label={messages.binding}
              value={options.binding}
              onChange={(value) => options.setBinding(value as Binding)}
            >
              <option value="leftBinding">{messages.leftBinding}</option>
              <option value="rightBinding">{messages.rightBinding}</option>
            </Select>
          ) : (
            <>
              <div className="grid grid-cols-2 items-end gap-3">
                <Select
                  label={messages.pagesPerSheet}
                  value={String(options.pagesPerSheet)}
                  onChange={(value) =>
                    options.setPagesPerSheet(Number(value) as PagesPerSheet)
                  }
                >
                  {[2, 4, 6, 9].map((count) => (
                    <option key={count} value={count}>
                      {count}
                    </option>
                  ))}
                </Select>
                <Select
                  label={messages.orientation}
                  value={options.orientation}
                  onChange={(value) =>
                    options.setOrientation(value as Orientation)
                  }
                >
                  <option value="landscape">{messages.landscape}</option>
                  <option value="portrait">{messages.portrait}</option>
                </Select>
              </div>
              <Select
                label={messages.order}
                value={options.order}
                onChange={(value) => options.setOrder(value as PageOrder)}
              >
                <option value="leftToRight">{messages.leftToRight}</option>
                <option value="rightToLeft">{messages.rightToLeft}</option>
              </Select>
            </>
          )}
          <label className="grid gap-1.5 text-sm font-medium">
            {messages.margin}
            <Input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              value={options.margin}
              aria-invalid={!valid}
              aria-describedby={valid ? undefined : hint}
              onChange={(event) => options.setMargin(event.currentTarget.value)}
              onBlur={(event) => {
                const { value, valueAsNumber } = event.currentTarget
                if (value === "" || valueAsNumber < 0) options.setMargin("0")
              }}
              className="min-h-10 font-normal tabular-nums"
            />
          </label>
          {!valid && (
            <p id={hint} className="text-sm text-destructive">
              {messages.invalidMargin}
            </p>
          )}
          <Button
            type="button"
            className="min-h-11 whitespace-normal"
            disabled={!valid || busy}
            onClick={download}
          >
            <Download data-icon="inline-start" aria-hidden="true" />
            {messages.download}
          </Button>
          {options.mode === "booklet" && (
            <p className="text-sm text-muted-foreground">{messages.duplex}</p>
          )}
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
    <div className="grid min-w-0 gap-1.5 text-sm font-medium">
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
