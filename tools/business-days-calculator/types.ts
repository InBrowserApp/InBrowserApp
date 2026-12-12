import type { ToolMeta } from "@workspace/tool-sdk"

type BusinessDaysCalculatorMessages = Readonly<{
  meta: ToolMeta
  rulesTitle: string
  selectionModeLabel: string
  weekendDaysLabel: string
  workingDaysLabel: string
  weekendHint: string
  workingHint: string
  noWorkingDaysLabel: string
  holidayCalendarLabel: string
  noHolidayCalendar: string
  thailandFinancialCalendar: string
  holidayCalendarScope: string
  holidayCalendarSource: string
  holidayCalendarOutside: string
  holidaysLabel: string
  holidayPlaceholder: string
  holidayHint: string
  holidayNote: string
  invalidHolidaysLabel: string
  countTitle: string
  startDateLabel: string
  endDateLabel: string
  includeEndpointsLabel: string
  rangeSwappedLabel: string
  businessDaysLabel: string
  totalDaysLabel: string
  weekendDaysCountLabel: string
  holidayDaysCountLabel: string
  offsetTitle: string
  windowLabel: string
  minimumDaysLabel: string
  maximumDaysLabel: string
  earliestDateLabel: string
  latestDateLabel: string
  invalidDaysLabel: string
  reversedDaysLabel: string
  outsideRangeLabel: string
  baseDateLabel: string
  businessDaysOffsetLabel: string
  includeStartLabel: string
  addLabel: string
  subtractLabel: string
  copyLabel: string
  copiedLabel: string
  weekdaySunShort: string
  weekdayMonShort: string
  weekdayTueShort: string
  weekdayWedShort: string
  weekdayThuShort: string
  weekdayFriShort: string
  weekdaySatShort: string
}>

export type { BusinessDaysCalculatorMessages }
