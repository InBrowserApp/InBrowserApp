import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, describe, expect, test } from "vitest"

import BusinessDaysCalculatorClient from "./client"
import { STORAGE_KEYS } from "./client/storage"

import catalog from "./messages/en.json"
import meta from "./meta/en.json"

const messages = { meta, ...catalog }

afterEach(() => {
  cleanup()
  window.localStorage.clear()
})

describe("BusinessDaysCalculatorClient", () => {
  test("restores persisted state and derives count plus offset results", async () => {
    window.localStorage.setItem(STORAGE_KEYS.startDate, "2026-04-20")
    window.localStorage.setItem(STORAGE_KEYS.endDate, "2026-04-26")
    window.localStorage.setItem(STORAGE_KEYS.baseDate, "2026-04-20")
    window.localStorage.setItem(STORAGE_KEYS.dayOffset, "3")
    window.localStorage.setItem(STORAGE_KEYS.includeEndpoints, "true")
    window.localStorage.setItem(STORAGE_KEYS.includeStart, "false")
    window.localStorage.setItem(STORAGE_KEYS.weekdayMode, "weekend")
    window.localStorage.setItem(
      STORAGE_KEYS.weekendDays,
      JSON.stringify([0, 6])
    )
    window.localStorage.setItem(STORAGE_KEYS.holidayInput, "2026-04-22")

    render(<BusinessDaysCalculatorClient lang="en" messages={messages} />)

    const countCard = screen.getByTestId("business-days-count-card")
    const offsetCard = screen.getByTestId("business-days-offset-card")

    await waitFor(() => {
      expect(within(countCard).getByLabelText("Start date")).toHaveProperty(
        "value",
        "2026-04-20"
      )
    })

    expect(
      within(countCard).getByTestId("business-days-result").textContent
    ).toBe("4")
    expect(within(countCard).getByTestId("total-days-result").textContent).toBe(
      "7"
    )
    expect(within(offsetCard).getByTestId("add-date-result").textContent).toBe(
      "2026-04-24"
    )
    expect(
      within(offsetCard).getByTestId("subtract-date-result").textContent
    ).toBe("2026-04-15")
  })

  test("switches to working-day mode and recalculates from selected working days", async () => {
    window.localStorage.setItem(STORAGE_KEYS.startDate, "2026-04-20")
    window.localStorage.setItem(STORAGE_KEYS.endDate, "2026-04-26")
    window.localStorage.setItem(STORAGE_KEYS.baseDate, "2026-04-20")
    window.localStorage.setItem(STORAGE_KEYS.dayOffset, "2")
    window.localStorage.setItem(
      STORAGE_KEYS.weekendDays,
      JSON.stringify([0, 6])
    )

    render(<BusinessDaysCalculatorClient lang="en" messages={messages} />)

    const rulesCard = screen.getByTestId("business-days-rules-card")
    const countCard = screen.getByTestId("business-days-count-card")

    await waitFor(() => {
      expect(within(countCard).getByLabelText("Start date")).toHaveProperty(
        "value",
        "2026-04-20"
      )
    })

    fireEvent.click(
      within(rulesCard).getByRole("radio", { name: "Working days" })
    )
    fireEvent.click(within(rulesCard).getByTestId("weekday-toggle-5"))

    await waitFor(() => {
      expect(
        within(countCard).getByTestId("business-days-result").textContent
      ).toBe("4")
      expect(
        within(rulesCard).queryByText("No working days selected.")
      ).toBeNull()
    })
  })

  test("applies the nationwide Thailand calendar without duplicating manual holidays", () => {
    window.localStorage.setItem(STORAGE_KEYS.startDate, "2026-12-14")
    window.localStorage.setItem(STORAGE_KEYS.endDate, "2026-12-18")
    window.localStorage.setItem(STORAGE_KEYS.baseDate, "2026-12-15")
    window.localStorage.setItem(STORAGE_KEYS.dayOffset, "1")

    const { unmount } = render(
      <BusinessDaysCalculatorClient lang="en" messages={messages} />
    )
    expect(screen.getByTestId("business-days-result").textContent).toBe("5")
    expect(screen.getByTestId("add-date-result").textContent).toBe("2026-12-16")

    fireEvent.click(
      screen.getByRole("radio", { name: /Thailand financial institutions/ })
    )
    expect(screen.getByTestId("business-days-result").textContent).toBe("4")
    expect(screen.getByTestId("holiday-days-result").textContent).toBe("1")
    expect(screen.getByTestId("add-date-result").textContent).toBe("2026-12-17")
    expect(
      screen
        .getByRole("link", { name: messages.holidayCalendarSource })
        .getAttribute("href")
    ).toBe("https://www.bot.or.th/en/financial-institutions-holiday.html")

    const additional = screen.getByRole("textbox", {
      name: messages.holidaysLabel,
    })
    fireEvent.change(additional, {
      target: { value: "2026-12-16\n2026-12-18" },
    })
    expect(screen.getByTestId("business-days-result").textContent).toBe("3")
    expect(screen.getByTestId("holiday-days-result").textContent).toBe("2")
    unmount()

    render(<BusinessDaysCalculatorClient lang="en" messages={messages} />)
    expect(screen.getByTestId("business-days-result").textContent).toBe("3")
    fireEvent.click(
      screen.getByRole("radio", { name: messages.noHolidayCalendar })
    )
    expect(screen.getByTestId("holiday-input")).toHaveProperty(
      "value",
      "2026-12-16\n2026-12-18"
    )
    fireEvent.change(screen.getByTestId("holiday-input"), {
      target: { value: "2026-12-18" },
    })
    expect(screen.getByTestId("business-days-result").textContent).toBe("4")
  })

  test("covers both published years and explains dates beyond the preset", () => {
    window.localStorage.setItem(STORAGE_KEYS.thaiHolidayCalendar, "true")
    window.localStorage.setItem(STORAGE_KEYS.startDate, "2026-12-30")
    window.localStorage.setItem(STORAGE_KEYS.endDate, "2027-01-04")
    window.localStorage.setItem(STORAGE_KEYS.baseDate, "2026-12-30")
    window.localStorage.setItem(STORAGE_KEYS.dayOffset, "1")

    render(<BusinessDaysCalculatorClient lang="th" messages={messages} />)
    expect(
      screen.getByRole("radio", { name: /พ\.ศ\. 2569–2570/ })
    ).toHaveProperty("checked", true)
    expect(screen.getByTestId("business-days-result").textContent).toBe("2")
    expect(screen.getByTestId("holiday-days-result").textContent).toBe("2")
    expect(screen.getByTestId("add-date-result").textContent).toBe("2027-01-04")
    expect(screen.queryByText(/extends beyond/)).toBeNull()

    fireEvent.change(screen.getByTestId("end-date-input"), {
      target: { value: "2028-01-03" },
    })
    expect(
      within(screen.getByTestId("business-days-count-card")).getByRole("status")
        .textContent
    ).toContain("2569–2570")
    fireEvent.change(screen.getByTestId("base-date-input"), {
      target: { value: "2027-12-30" },
    })
    expect(screen.getByTestId("add-date-result").textContent).toBe("2028-01-03")
    expect(
      within(screen.getByTestId("business-days-offset-card")).getByRole(
        "status"
      ).textContent
    ).toContain("2569–2570")
  })

  test.each([
    ["2025-12-31", "2026-01-02", "1", false],
    ["2028-01-01", "2027-12-30", "1", false],
    ["2025-12-30", "2025-12-31", "0", false],
    ["2025-12-30", "2026-01-02", "2", true],
  ])(
    "checks calendar coverage for the counted dates inside %s through %s",
    (start, end, totalDays, showNotice) => {
      window.localStorage.setItem(STORAGE_KEYS.thaiHolidayCalendar, "true")
      window.localStorage.setItem(STORAGE_KEYS.includeEndpoints, "false")
      window.localStorage.setItem(STORAGE_KEYS.startDate, start)
      window.localStorage.setItem(STORAGE_KEYS.endDate, end)

      render(<BusinessDaysCalculatorClient lang="en" messages={messages} />)

      const countCard = within(screen.getByTestId("business-days-count-card"))
      expect(countCard.getByTestId("total-days-result").textContent).toBe(
        totalDays
      )
      expect(Boolean(countCard.queryByText(/extends beyond/))).toBe(showNotice)
    }
  )

  test("leaves Bangkok-specific days available as manual additions", () => {
    window.localStorage.setItem(STORAGE_KEYS.thaiHolidayCalendar, "true")
    window.localStorage.setItem(STORAGE_KEYS.startDate, "2026-10-16")
    window.localStorage.setItem(STORAGE_KEYS.endDate, "2026-10-16")
    render(<BusinessDaysCalculatorClient lang="en" messages={messages} />)
    expect(screen.getByTestId("business-days-result").textContent).toBe("1")
    fireEvent.change(screen.getByTestId("holiday-input"), {
      target: { value: "2026-10-16" },
    })
    expect(screen.getByTestId("business-days-result").textContent).toBe("0")
  })

  test("shows invalid holiday feedback and no-working-days guardrails", async () => {
    window.localStorage.setItem(STORAGE_KEYS.startDate, "2026-04-20")
    window.localStorage.setItem(STORAGE_KEYS.endDate, "2026-04-20")
    window.localStorage.setItem(STORAGE_KEYS.baseDate, "2026-04-20")

    render(<BusinessDaysCalculatorClient lang="en" messages={messages} />)

    const rulesCard = screen.getByTestId("business-days-rules-card")
    const offsetCard = screen.getByTestId("business-days-offset-card")

    await waitFor(() => {
      expect(within(rulesCard).getByTestId("holiday-input")).toBeTruthy()
    })

    fireEvent.change(within(rulesCard).getByTestId("holiday-input"), {
      target: { value: "invalid\n2026-04-25" },
    })

    for (let index = 1; index <= 5; index += 1) {
      fireEvent.click(within(rulesCard).getByTestId(`weekday-toggle-${index}`))
    }

    await waitFor(() => {
      expect(screen.getByText("Invalid entries: 1")).toBeTruthy()
      expect(screen.getAllByText("No working days selected.")).toHaveLength(2)
      expect(within(offsetCard).getAllByText("—")).toHaveLength(2)
    })
  })

  test("handles reversed ranges and start-inclusive offsets", async () => {
    window.localStorage.setItem(STORAGE_KEYS.startDate, "2026-04-26")
    window.localStorage.setItem(STORAGE_KEYS.endDate, "2026-04-20")
    window.localStorage.setItem(STORAGE_KEYS.baseDate, "2026-04-20")
    window.localStorage.setItem(STORAGE_KEYS.dayOffset, "1")
    window.localStorage.setItem(STORAGE_KEYS.includeStart, "true")

    render(<BusinessDaysCalculatorClient lang="en" messages={messages} />)

    const countCard = screen.getByTestId("business-days-count-card")
    const offsetCard = screen.getByTestId("business-days-offset-card")

    await waitFor(() => {
      expect(screen.getByText(messages.rangeSwappedLabel)).toBeTruthy()
      expect(
        within(offsetCard).getByTestId("add-date-result").textContent
      ).toBe("2026-04-20")
      expect(
        within(offsetCard).getByTestId("subtract-date-result").textContent
      ).toBe("2026-04-20")
    })

    fireEvent.click(
      within(countCard).getByRole("switch", {
        name: "Include start/end dates",
      })
    )

    await waitFor(() => {
      expect(
        within(countCard).getByTestId("business-days-result").textContent
      ).toBe("4")
    })
  })

  test("updates direct date and offset inputs", async () => {
    window.localStorage.setItem(STORAGE_KEYS.startDate, "2026-04-20")
    window.localStorage.setItem(STORAGE_KEYS.endDate, "2026-04-26")
    window.localStorage.setItem(STORAGE_KEYS.baseDate, "2026-04-20")
    window.localStorage.setItem(STORAGE_KEYS.dayOffset, "2")

    render(<BusinessDaysCalculatorClient lang="en" messages={messages} />)

    const countCard = screen.getByTestId("business-days-count-card")
    const offsetCard = screen.getByTestId("business-days-offset-card")

    await waitFor(() => {
      expect(
        within(countCard).getByTestId("business-days-result").textContent
      ).toBe("5")
    })

    fireEvent.change(within(countCard).getByTestId("start-date-input"), {
      target: { value: "2026-04-21" },
    })
    fireEvent.change(within(countCard).getByTestId("end-date-input"), {
      target: { value: "2026-04-24" },
    })
    fireEvent.change(within(offsetCard).getByTestId("base-date-input"), {
      target: { value: "2026-04-23" },
    })
    fireEvent.change(
      within(offsetCard).getByTestId("business-days-offset-input"),
      {
        target: { value: "-4" },
      }
    )

    expect(screen.getByRole("alert").textContent).toBe(
      messages.invalidDaysLabel
    )
    fireEvent.change(
      within(offsetCard).getByTestId("business-days-offset-input"),
      {
        target: { value: "0" },
      }
    )
    await waitFor(() => {
      expect(
        within(countCard).getByTestId("business-days-result").textContent
      ).toBe("4")
      expect(
        within(offsetCard).getByTestId("add-date-result").textContent
      ).toBe("2026-04-23")
      expect(
        within(offsetCard).getByTestId("subtract-date-result").textContent
      ).toBe("2026-04-23")
    })
  })
  test("shows both delivery dates using the same start and holiday rules", () => {
    window.localStorage.setItem(STORAGE_KEYS.baseDate, "2026-03-02")
    render(<BusinessDaysCalculatorClient lang="en" messages={messages} />)
    fireEvent.click(screen.getByRole("radio", { name: messages.windowLabel }))
    const earliest = screen.getByTestId("earliest-date-result")
    const latest = screen.getByTestId("latest-date-result")
    expect(earliest.textContent).toBe("2026-03-09")
    expect(latest.textContent).toBe("2026-03-11")
    fireEvent.click(
      screen.getByRole("switch", { name: messages.includeStartLabel })
    )
    expect(earliest.textContent).toBe("2026-03-06")
    expect(latest.textContent).toBe("2026-03-10")
    fireEvent.change(screen.getByTestId("holiday-input"), {
      target: { value: "2026-03-06" },
    })
    expect(earliest.textContent).toBe("2026-03-09")
    expect(latest.textContent).toBe("2026-03-11")
    fireEvent.click(screen.getByRole("radio", { name: messages.offsetTitle }))
    expect(screen.getByTestId("subtract-date-result").textContent).toBe(
      "2026-02-24"
    )
  })

  test("warns when only the earliest result is available outside the preset years", () => {
    window.localStorage.setItem(STORAGE_KEYS.thaiHolidayCalendar, "true")
    window.localStorage.setItem(STORAGE_KEYS.baseDate, "2028-01-02")
    render(<BusinessDaysCalculatorClient lang="en" messages={messages} />)
    fireEvent.click(screen.getByRole("radio", { name: messages.windowLabel }))
    fireEvent.change(screen.getByLabelText(messages.maximumDaysLabel), {
      target: { value: "100000000" },
    })
    const card = within(screen.getByTestId("business-days-offset-card"))
    expect(card.getByRole("status").textContent).toContain("extends beyond")
    expect(
      card.getByRole("button", { name: "Copy Earliest date" })
    ).toHaveProperty("disabled", false)
    expect(
      card.getByRole("button", { name: "Copy Latest date" })
    ).toHaveProperty("disabled", true)
  })

  test("recovers from invalid ranges and allows equal bounds, including zero", () => {
    window.localStorage.setItem(STORAGE_KEYS.baseDate, "2026-03-02")
    render(<BusinessDaysCalculatorClient lang="en" messages={messages} />)
    fireEvent.click(screen.getByRole("radio", { name: messages.windowLabel }))
    const low = screen.getByLabelText(messages.minimumDaysLabel)
    const high = screen.getByLabelText(messages.maximumDaysLabel)
    const earliest = screen.getByTestId("earliest-date-result")
    const latest = screen.getByTestId("latest-date-result")
    for (const value of ["", "0.5", "-1"]) {
      fireEvent.change(high, { target: { value } })
      expect(screen.getByRole("alert").textContent).toBe(
        messages.invalidDaysLabel
      )
      expect(latest.textContent).toBe("—")
    }
    fireEvent.change(high, { target: { value: "0" } })
    expect(screen.getByRole("alert").textContent).toBe(
      messages.reversedDaysLabel
    )
    expect(earliest.textContent).toBe("—")
    fireEvent.change(low, { target: { value: "0" } })
    expect(screen.queryByRole("alert")).toBeNull()
    expect(earliest.textContent).toBe("2026-03-02")
    expect(latest.textContent).toBe("2026-03-02")
    fireEvent.change(high, { target: { value: "999999999999" } })
    expect(screen.getByRole("alert").textContent).toBe(
      messages.outsideRangeLabel
    )
    expect(latest.textContent).toBe("—")
    fireEvent.change(screen.getByTestId("base-date-input"), {
      target: { value: "" },
    })
    expect(earliest.textContent).toBe("—")
  })
})
