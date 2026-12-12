import { useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/ui/toggle-group"
import { CalendarDays } from "@workspace/ui/icons"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Switch } from "@workspace/ui/components/ui/switch"
import { cn } from "@workspace/ui/lib/utils"

import { offsetDates } from "../client/offset-dates"
import { isOutsideCalendar } from "../holiday-calendar"

import type { BusinessDaysCalculatorMessages } from "../types"

type OffsetCardProps = Readonly<{
  messages: BusinessDaysCalculatorMessages
  baseDate: string
  dayOffset: string
  includeStart: boolean
  weekendDays: ReadonlySet<number>
  holidays: ReadonlySet<string>
  calendarNotice?: string
  onBaseDateChange: (value: string) => void
  onDayOffsetChange: (value: string) => void
  onIncludeStartChange: (value: boolean) => void
}>

type ResultDateCardProps = Readonly<{
  title: string
  value: string
  copyLabel: string
  copiedLabel: string
  tone: "default" | "muted"
  testId: string
}>

const toneClasses = {
  default: "border-primary/20 bg-primary/5",
  muted: "border-border/70 bg-muted/30",
} as const

function ResultDateCard({
  title,
  value,
  copyLabel,
  copiedLabel,
  tone,
  testId,
}: ResultDateCardProps) {
  return (
    <div className={cn("rounded-xl border p-4", toneClasses[tone])}>
      <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
        {title}
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <p
          className="text-xl font-semibold tracking-tight whitespace-nowrap text-foreground"
          dir="ltr"
          data-testid={testId}
        >
          {value || "—"}
        </p>
        <ToolCopyButton
          value={value}
          copyLabel={copyLabel}
          copiedLabel={copiedLabel}
          size="icon-sm"
          variant="ghost"
          ariaLabel={`${copyLabel} ${title}`}
        />
      </div>
    </div>
  )
}

function DaysInput({
  id,
  label,
  value,
  onChange,
}: Readonly<{
  id: string
  label: string
  value: string
  onChange: (value: string) => void
}>) {
  return (
    <div className="grid content-end gap-2">
      <Label htmlFor={id} className="leading-snug">
        {label}
      </Label>
      <Input
        id={id}
        type="number"
        min="0"
        step="1"
        inputMode="numeric"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        data-testid={id + "-input"}
      />
    </div>
  )
}

function OffsetCard({
  messages,
  baseDate,
  dayOffset,
  includeStart,
  weekendDays,
  holidays,
  calendarNotice,
  onBaseDateChange,
  onDayOffsetChange,
  onIncludeStartChange,
}: OffsetCardProps) {
  const [mode, setMode] = useState("offset")
  const [minimum, setMinimum] = useState("5")
  const [maximum, setMaximum] = useState("7")
  const isRange = mode === "range"
  const {
    firstDate = "",
    secondDate = "",
    error,
  } = offsetDates({
    baseDate,
    start: isRange ? minimum : dayOffset,
    end: isRange ? maximum : undefined,
    weekendDays,
    holidays,
    includeStart,
  })
  const showNotice =
    calendarNotice &&
    (firstDate || secondDate) &&
    [baseDate, firstDate, secondDate].some(
      (date) => date && isOutsideCalendar(date)
    )
  const modeStyle =
    "h-auto min-h-10 w-full rounded-lg px-2 py-2 whitespace-normal [overflow-wrap:anywhere] leading-snug data-[state=on]:bg-background data-[state=on]:shadow-sm"

  return (
    <ToolPanelCard data-testid="business-days-offset-card">
      <ToolPanelCardContent className="gap-5">
        <ToggleGroup
          type="single"
          value={mode}
          onValueChange={(value) => {
            if (value) setMode(value)
          }}
          aria-label={messages.meta.name}
          spacing={1}
          className="grid w-full grid-cols-1 rounded-xl bg-muted/60 p-1 min-[380px]:grid-cols-2"
        >
          <ToggleGroupItem value="offset" className={modeStyle}>
            {messages.offsetTitle}
          </ToggleGroupItem>
          <ToggleGroupItem value="range" className={modeStyle}>
            <CalendarDays aria-hidden="true" />
            {messages.windowLabel}
          </ToggleGroupItem>
        </ToggleGroup>
        <div className={cn("grid gap-4", !isRange && "sm:grid-cols-2")}>
          <div className="grid min-w-0 content-end gap-2">
            <Label htmlFor="business-days-base">{messages.baseDateLabel}</Label>
            <Input
              id="business-days-base"
              type="date"
              value={baseDate}
              onChange={(event) => onBaseDateChange(event.target.value)}
              data-testid="base-date-input"
            />
          </div>
          {isRange ? (
            <div className="grid grid-cols-2 gap-4">
              <DaysInput
                id="business-days-minimum"
                label={messages.minimumDaysLabel}
                value={minimum}
                onChange={setMinimum}
              />
              <DaysInput
                id="business-days-maximum"
                label={messages.maximumDaysLabel}
                value={maximum}
                onChange={setMaximum}
              />
            </div>
          ) : (
            <DaysInput
              id="business-days-offset"
              label={messages.businessDaysOffsetLabel}
              value={dayOffset}
              onChange={onDayOffsetChange}
            />
          )}
        </div>

        <label className="flex items-center gap-3 text-sm font-medium">
          <Switch
            checked={includeStart}
            onCheckedChange={onIncludeStartChange}
            aria-label={messages.includeStartLabel}
          />
          <span>{messages.includeStartLabel}</span>
        </label>

        {showNotice && (
          <p role="status" className="text-sm text-muted-foreground">
            {calendarNotice}
          </p>
        )}

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {messages[error]}
          </p>
        )}

        <div aria-live="polite" className="grid gap-4 sm:grid-cols-2">
          <ResultDateCard
            title={isRange ? messages.earliestDateLabel : messages.addLabel}
            value={firstDate}
            copyLabel={messages.copyLabel}
            copiedLabel={messages.copiedLabel}
            tone="default"
            testId={isRange ? "earliest-date-result" : "add-date-result"}
          />
          <ResultDateCard
            title={isRange ? messages.latestDateLabel : messages.subtractLabel}
            value={secondDate}
            copyLabel={messages.copyLabel}
            copiedLabel={messages.copiedLabel}
            tone={isRange ? "default" : "muted"}
            testId={isRange ? "latest-date-result" : "subtract-date-result"}
          />
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}

export { OffsetCard }
