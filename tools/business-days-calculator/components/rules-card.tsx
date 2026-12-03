import { useId } from "react"

import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Badge } from "@workspace/ui/components/ui/badge"
import {
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import {
  FieldError,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@workspace/ui/components/ui/field"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { CalendarDays } from "@workspace/ui/icons"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/ui/toggle-group"
import { cn } from "@workspace/ui/lib/utils"

import type { WeekdayIndex } from "../core/business-days"
import type { BusinessDaysCalculatorMessages } from "../types"

type RulesCardProps = Readonly<{
  lang: string
  messages: BusinessDaysCalculatorMessages
  weekdayMode: "weekend" | "working"
  selectedDays: ReadonlyArray<WeekdayIndex>
  holidayInput: string
  holidayInvalidCount: number
  hasWorkingDays: boolean
  workingDayCount: number
  holidayCount: number
  useThaiCalendar: boolean
  calendarYears: string
  onWeekdayModeChange: (value: "weekend" | "working") => void
  onSelectedDaysChange: (values: WeekdayIndex[]) => void
  onHolidayInputChange: (value: string) => void
  onCalendarChange: (value: boolean) => void
}>

const weekdayLabelKeys = [
  "weekdaySunShort",
  "weekdayMonShort",
  "weekdayTueShort",
  "weekdayWedShort",
  "weekdayThuShort",
  "weekdayFriShort",
  "weekdaySatShort",
] as const

function formatTemplate(template: string, value: number) {
  return template.replace("{count}", String(value))
}

function RulesCard({
  lang,
  messages,
  weekdayMode,
  selectedDays,
  holidayInput,
  holidayInvalidCount,
  hasWorkingDays,
  workingDayCount,
  holidayCount,
  useThaiCalendar,
  calendarYears,
  onWeekdayModeChange,
  onSelectedDaysChange,
  onHolidayInputChange,
  onCalendarChange,
}: RulesCardProps) {
  const calendarId = useId()
  const selectionHint =
    weekdayMode === "weekend" ? messages.weekendHint : messages.workingHint

  return (
    <ToolPanelCard data-testid="business-days-rules-card">
      <CardHeader className="border-b">
        <div>
          <CardTitle>{messages.rulesTitle}</CardTitle>
          <CardDescription>{selectionHint}</CardDescription>
        </div>
        <CardAction>
          <Badge variant="outline">
            {workingDayCount}/7 {messages.workingDaysLabel}
          </Badge>
          <Badge variant="outline">
            {holidayCount} {messages.holidaysLabel}
          </Badge>
        </CardAction>
      </CardHeader>

      <ToolPanelCardContent className="gap-6">
        <FieldSet>
          <FieldTitle>{messages.selectionModeLabel}</FieldTitle>
          <ToggleGroup
            type="single"
            className="grid w-full grid-cols-2 rounded-xl bg-muted/40 p-1"
            value={weekdayMode}
            onValueChange={(value) => {
              if (value === "weekend" || value === "working") {
                onWeekdayModeChange(value)
              }
            }}
          >
            <ToggleGroupItem
              value="weekend"
              aria-label={messages.weekendDaysLabel}
              className="w-full rounded-lg border-0 bg-transparent px-3 shadow-none hover:bg-background/70 data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-sm"
            >
              {messages.weekendDaysLabel}
            </ToggleGroupItem>
            <ToggleGroupItem
              value="working"
              aria-label={messages.workingDaysLabel}
              className="w-full rounded-lg border-0 bg-transparent px-3 shadow-none hover:bg-background/70 data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-sm"
            >
              {messages.workingDaysLabel}
            </ToggleGroupItem>
          </ToggleGroup>
        </FieldSet>

        <FieldSet>
          <FieldTitle>
            {weekdayMode === "weekend"
              ? messages.weekendDaysLabel
              : messages.workingDaysLabel}
          </FieldTitle>
          <div className="rounded-2xl border border-border/70 bg-border/50 p-px shadow-sm">
            <ToggleGroup
              type="multiple"
              className="grid w-full grid-cols-7 gap-px overflow-hidden rounded-[calc(var(--radius-xl)-1px)] bg-border/50"
              value={selectedDays.map(String)}
              onValueChange={(values) => {
                const nextValues = values
                  .map((value) => Number(value))
                  .filter(
                    (value) =>
                      Number.isInteger(value) && value >= 0 && value <= 6
                  )

                onSelectedDaysChange(nextValues as WeekdayIndex[])
              }}
            >
              {weekdayLabelKeys.map((key, index) => (
                <ToggleGroupItem
                  key={key}
                  value={String(index)}
                  aria-label={messages[key]}
                  className={cn(
                    "h-11 w-full rounded-none border-0 bg-background px-0 text-[0.78rem] font-medium shadow-none hover:bg-muted/70 sm:text-sm",
                    "data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:shadow-none"
                  )}
                  data-testid={`weekday-toggle-${index}`}
                >
                  {messages[key]}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          <FieldError>
            {hasWorkingDays ? null : messages.noWorkingDaysLabel}
          </FieldError>
        </FieldSet>

        <FieldSet
          className="gap-2"
          aria-describedby={useThaiCalendar ? calendarId : undefined}
        >
          <FieldLegend
            variant="label"
            className="inline-flex items-center gap-2"
          >
            <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
            {messages.holidayCalendarLabel}
          </FieldLegend>
          {(
            [
              [false, messages.noHolidayCalendar],
              [
                true,
                messages.thailandFinancialCalendar.replace(
                  "{years}",
                  calendarYears
                ),
              ],
            ] as const
          ).map(([enabled, label]) => (
            <label
              key={label}
              className="flex cursor-pointer items-start gap-2 rounded-lg border p-3 text-sm has-checked:border-primary/40 has-checked:bg-primary/5"
            >
              <input
                type="radio"
                name={calendarId}
                className="mt-0.5 size-4 shrink-0 accent-primary"
                checked={useThaiCalendar === enabled}
                onChange={() => onCalendarChange(enabled)}
              />
              <span>{label}</span>
            </label>
          ))}
          {useThaiCalendar && (
            <p id={calendarId} className="text-sm text-muted-foreground">
              {messages.holidayCalendarScope}{" "}
              <a
                className="text-foreground underline underline-offset-4"
                href={`https://www.bot.or.th/${lang === "th" ? "th" : "en"}/financial-institutions-holiday.html`}
              >
                {messages.holidayCalendarSource}
              </a>
            </p>
          )}
        </FieldSet>

        <FieldSet>
          <Label htmlFor="business-days-holidays">
            {messages.holidaysLabel}
          </Label>
          <Textarea
            id="business-days-holidays"
            value={holidayInput}
            onChange={(event) => {
              onHolidayInputChange(event.target.value)
            }}
            placeholder={messages.holidayPlaceholder}
            className="min-h-28"
            spellCheck={false}
            data-testid="holiday-input"
          />
          <p className="text-sm text-muted-foreground">
            {messages.holidayHint}
          </p>
          <p className="text-sm text-muted-foreground">
            {messages.holidayNote}
          </p>
          <FieldError>
            {holidayInvalidCount > 0
              ? formatTemplate(
                  messages.invalidHolidaysLabel,
                  holidayInvalidCount
                )
              : null}
          </FieldError>
        </FieldSet>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}

export { RulesCard }
