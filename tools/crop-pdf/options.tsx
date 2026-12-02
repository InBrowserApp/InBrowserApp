import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { Crop, Download, Scan } from "@workspace/ui/icons"
import { pointsPerMillimeter, type Settings } from "./core/geometry"
import type { Messages } from "./types"

const edges = ["top", "right", "bottom", "left"] as const
const points = (value: string) =>
  Math.max(0, Number(value) || 0) * pointsPerMillimeter

export function useCropOptions() {
  const [mode, setMode] = useState<"auto" | "manual">("auto")
  const [padding, setPadding] = useState("3")
  const [margins, setMargins] = useState({
    top: "0",
    right: "0",
    bottom: "0",
    left: "0",
  })
  const [scope, setScope] = useState<"allPages" | "currentPage">("allPages")
  const settings: Settings =
    mode === "auto"
      ? { mode, padding: points(padding) }
      : {
          mode,
          margins: {
            top: points(margins.top),
            right: points(margins.right),
            bottom: points(margins.bottom),
            left: points(margins.left),
          },
        }
  return {
    mode,
    setMode,
    padding,
    setPadding,
    margins,
    setMargins,
    scope,
    setScope,
    settings,
  }
}

export function CropOptions({
  options,
  messages,
  ready,
  busy,
  download,
}: {
  options: ReturnType<typeof useCropOptions>
  messages: Messages
  ready: boolean
  busy: boolean
  download: () => void
}) {
  const scopeId = useId()
  const {
    mode,
    setMode,
    padding,
    setPadding,
    margins,
    setMargins,
    scope,
    setScope,
  } = options
  return (
    <Card className="min-w-0 gap-4 py-4">
      <CardHeader>
        <CardTitle>{messages.cropSettings}</CardTitle>
      </CardHeader>
      <CardContent>
        <fieldset disabled={busy} className="flex min-w-0 flex-col gap-4">
          <Tabs
            value={mode}
            onValueChange={(value) =>
              setMode(value === "manual" ? "manual" : "auto")
            }
            dir={document.documentElement.dir === "rtl" ? "rtl" : "ltr"}
          >
            <TabsList className="h-auto w-full flex-wrap group-data-[orientation=horizontal]/tabs:h-auto">
              <TabsTrigger value="auto" className="min-h-10 whitespace-normal">
                <Scan aria-hidden="true" />
                {messages.auto}
              </TabsTrigger>
              <TabsTrigger
                value="manual"
                className="min-h-10 whitespace-normal"
              >
                <Crop aria-hidden="true" />
                {messages.manual}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="auto">
              <Millimeters
                label={messages.padding}
                value={padding}
                onChange={setPadding}
              />
            </TabsContent>
            <TabsContent value="manual">
              <fieldset className="grid min-w-0 grid-cols-2 gap-3">
                <legend className="mb-2 text-sm font-medium">
                  {messages.margins}
                </legend>
                {edges.map((edge) => (
                  <Millimeters
                    key={edge}
                    label={messages[edge]}
                    value={margins[edge]}
                    onChange={(value) =>
                      setMargins((current) => ({ ...current, [edge]: value }))
                    }
                  />
                ))}
              </fieldset>
            </TabsContent>
          </Tabs>
          <div className="grid gap-2 text-sm font-medium">
            <label htmlFor={scopeId}>{messages.applyTo}</label>
            <select
              id={scopeId}
              className="h-10 min-w-0 rounded-md border bg-background px-3 font-normal"
              value={scope}
              onChange={(event) =>
                setScope(
                  event.currentTarget.value === "currentPage"
                    ? "currentPage"
                    : "allPages"
                )
              }
            >
              <option value="allPages">{messages.allPages}</option>
              <option value="currentPage">{messages.currentPage}</option>
            </select>
          </div>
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

function Millimeters({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="grid gap-2 text-sm font-medium">
      {label}
      <Input
        type="number"
        inputMode="decimal"
        min="0"
        step="0.1"
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        className="min-h-10 font-normal tabular-nums"
      />
    </label>
  )
}
