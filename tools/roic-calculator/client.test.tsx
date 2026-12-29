import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import Calculator from "./client"
import { blank, calculate, example } from "./core/roic"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

test("uses annual operating profit and opening and closing balances", () => {
  for (const direct of [true, false])
    for (const known of [true, false]) {
      expect(calculate(example, direct, known, "en").result).toEqual({
        roic: "12%",
        nopat: "120",
        average: "1000",
        spread: "+4",
      })
    }
  const run = (changes: Partial<typeof blank>) =>
    calculate({ ...example, ...changes }, false, false, "en")
  expect(run({ ebit: "-150" }).result).toMatchObject({
    roic: "-12%",
    spread: "-20",
  })
  expect(run({ ebit: "-150", tax: "100", wacc: "0" }).result).toMatchObject({
    roic: "0%",
    spread: "0",
  })
  expect(run({ tax: "0", wacc: "" }).result).toMatchObject({
    roic: "15%",
    spread: undefined,
  })
  expect(run({ tax: "20", wacc: "12.0000001" }).result?.spread).toBe(
    "-0.0000001"
  )
  expect(run({ start: "-100", end: "100" }).errors.end).toBe("positive")
  expect(run({ start: "0" }).crossing).toBe(true)
  expect(run({ end: "0" }).crossing).toBe(true)
  for (const tax of ["101", "-1"]) expect(run({ tax }).errors.tax).toBe("rate")
  for (const wacc of ["1e3", "one", "9".repeat(16)])
    expect(run({ wacc }).errors.wacc).toBe("invalid")
  expect(run({ wacc: "1" + "0".repeat(48) }).errors.wacc).toBe("tooLong")
  expect(run({ wacc: "1" + "0".repeat(47) }).result).toBeDefined()
  for (const key of ["ebit", "tax", "start", "end"])
    expect(run({ [key]: "" }).result).toBeUndefined()
  expect(
    calculate({ ...example, average: "0" }, true, true, "en").errors.average
  ).toBe("positive")
  expect(
    calculate({ ...example, nopat: "1,5", average: "12" }, true, true, "de")
      .result?.roic
  ).toBe("12,5 %")
})
test("switches between independent sources and copies only the active results", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="he" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  fireEvent.click(button(m.example))
  edit(m.start, "0")
  screen.getByText(m.crossing)
  edit(m.tax, "123")
  screen.getByText(m.rate)
  fireEvent.click(screen.getByLabelText(m.direct))
  fireEvent.click(screen.getByLabelText(m.known))
  expect((screen.getByLabelText(m.nopat) as HTMLInputElement).value).toBe("")
  expect((screen.getByLabelText(m.average) as HTMLInputElement).value).toBe("")
  edit(m.nopat, "120")
  edit(m.average, "1000")
  edit(m.wacc, "")
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(copy.mock.calls[0]![0]).toContain("\u206612%\u2069")
  expect(copy.mock.calls[0]![0]).not.toContain(m.spread)
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.nopat))
  screen.getByText(m.empty)
  fireEvent.click(button(m.example))
  screen.getByText("12%")
  fireEvent.click(screen.getByLabelText(m.direct))
  fireEvent.click(screen.getByLabelText(m.known))
  screen.getByText(m.empty)
})
test("shows a signed spread in points and removes stale results on invalid input", () => {
  render(<Calculator lang="en" messages={m} />)
  expect(screen.getByLabelText(m.wacc).hasAttribute("placeholder")).toBe(false)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  screen.getByText("+4")
  fireEvent.change(screen.getByLabelText(m.wacc), { target: { value: "1e3" } })
  expect(screen.queryByText("+4")).toBeNull()
  screen.getByText(m.invalid)
})

test("allows the displayed small fractional amounts to be reused as direct inputs", () => {
  for (const lang of ["en", "de", "fr", "ar", "hi", "zh-CN"]) {
    const localized = (n: number) =>
      new Intl.NumberFormat(lang, {
        useGrouping: false,
        maximumSignificantDigits: 15,
      }).format(n)
    const result = calculate(
      {
        ...example,
        ebit: localized(0.123456789012345),
        tax: "0",
        start: localized(0.123456789012345),
        end: localized(0.24691357802469),
      },
      false,
      false,
      lang
    ).result!
    const again = calculate(
      { ...blank, nopat: result.nopat, average: result.average, wacc: "8" },
      true,
      true,
      lang
    ).result
    expect(again?.roic).toBe(result.roic)
    expect(again?.spread).toBe(result.spread)
  }
})
test("keeps an exact WACC comparison for near-equal and very small rates", () => {
  const result = calculate(
    {
      ...example,
      nopat: "0.000000000000000012",
      average: "100",
      wacc: "0.000000000000000012",
    },
    true,
    true,
    "en"
  ).result
  expect(result?.spread).toBe("0")
  expect(result?.roic).toBe("0.000000000000000012%")
})
test("distinguishes an omitted WACC from zero and parity across input sources", () => {
  const input = {
    ...example,
    ebit: "10",
    tax: "25",
    start: "50",
    end: "70",
    nopat: "7.5",
    average: "60",
  }
  for (const [wacc, spread] of [
    ["", undefined],
    ["0", "+12.5"],
    ["12.5", "0"],
  ] as const) {
    const draft = { ...input, wacc }
    const result = calculate(draft, false, false, "en").result
    expect(result?.roic).toBe("12.5%")
    expect(result?.spread).toBe(spread)
    expect(calculate(draft, true, true, "en").result).toEqual(result)
  }
})

test("uses the unrounded average when the cost of capital nearly matches ROIC", () => {
  const values = {
    ...example,
    nopat: "1",
    start: "99.9999999999999",
    end: "100",
    wacc: "1",
  }
  const { result } = calculate(values, true, false, "en")
  expect(result).toMatchObject({
    average: "100",
    roic: "1%",
    spread: "+0.0000000000000005",
  })
  const reversed = calculate(
    { ...values, start: "100.000000000001" },
    true,
    false,
    "en"
  )
  expect(reversed.result?.spread).toBe("-0.000000000000005")
})

test("carries the warning into copied results when capital crosses zero", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  fireEvent.change(screen.getByLabelText(m.start), {
    target: { value: "-100" },
  })
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  const text = copy.mock.calls[0]![0]
  expect(text).toContain(m.crossing)
  expect(text).toContain("24%")
  expect(text).toContain("+16")
})

test("uses unrounded average capital for reported NOPAT", () => {
  // Target 2024 annual report, Item 7, prior-year ROIC reconciliation (millions).
  const input = { ...blank, nopat: "4624", start: "28076", end: "29273" }
  expect(calculate(input, true, false, "en").result).toEqual({
    nopat: "4624",
    average: "28674.5",
    roic: "16.13%",
    spread: undefined,
  })
})

test("loads only the visible example and keeps clear and example actions separate", () => {
  render(<Calculator lang="en" messages={m} />)
  const button = (name: string) =>
    screen.getByRole("button", { name }) as HTMLButtonElement
  fireEvent.click(screen.getByLabelText(m.direct))
  fireEvent.click(screen.getByLabelText(m.known))
  const load = button(m.example)
  const clear = button(m.clear)
  expect(clear.disabled).toBe(true)
  fireEvent.click(load)
  screen.getByText("+4")
  expect(load.disabled).toBe(true)
  fireEvent.click(screen.getByLabelText(m.direct))
  fireEvent.click(screen.getByLabelText(m.known))
  for (const key of ["ebit", "tax", "start", "end"] as const) {
    expect((screen.getByLabelText(m[key]) as HTMLInputElement).value).toBe("")
  }
  fireEvent.click(clear)
  expect(clear.disabled).toBe(true)
  expect(load.disabled).toBe(false)
})
test("an example in an empty view does not overwrite a hidden manual draft", () => {
  render(<Calculator lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.ebit), { target: { value: "-42" } })
  fireEvent.click(screen.getByLabelText(m.direct))
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  screen.getByText("12%")
  fireEvent.click(screen.getByLabelText(m.direct))
  expect(screen.getByLabelText<HTMLInputElement>(m.ebit).value).toBe("-42")
  expect(screen.getByLabelText<HTMLInputElement>(m.tax).value).toBe("")
})

test("accepts the longest derived NOPAT and average as direct inputs", () => {
  const smallest = "." + "0".repeat(46) + "1"
  const { result } = calculate(
    {
      ...blank,
      ebit: smallest,
      tax: "99.9999999999999",
      start: smallest,
      end: "0",
    },
    false,
    false,
    "en"
  )
  expect(result?.nopat).toBe("0." + "0".repeat(61) + "1")
  expect(result?.average).toBe("0." + "0".repeat(47) + "5")
  const direct = calculate(
    { ...blank, nopat: result!.nopat, average: result!.average },
    true,
    true,
    "en"
  )
  expect(direct.result).toEqual(result)
})

test("shows the applicable length limit when switching input sources", () => {
  render(<Calculator lang="en" messages={m} />)
  const paste = (label: string) =>
    fireEvent.change(screen.getByLabelText(label), {
      target: { value: "1".repeat(65) },
    })
  paste(m.ebit)
  expect(screen.getByRole("alert").textContent).toContain("48")
  fireEvent.click(screen.getByLabelText(m.direct))
  paste(m.nopat)
  expect(screen.getByRole("alert").textContent).toContain("64")
})

test("withholds results during an unfinished rate and reports it on blur", () => {
  render(<Calculator lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  const rate = screen.getByLabelText(m.wacc)
  fireEvent.focus(rate)
  fireEvent.change(rate, { target: { value: "-" } })
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.queryByText("+4")).toBeNull()
  expect(
    (screen.getByRole("button", { name: m.copy }) as HTMLButtonElement).disabled
  ).toBe(true)
  fireEvent.blur(rate)
  screen.getByText(m.invalid)
  fireEvent.change(rate, { target: { value: "-1" } })
  screen.getByText("+13")
})

test("associates a nonpositive average with both balances", () => {
  render(<Calculator lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  fireEvent.change(screen.getByLabelText(m.start), {
    target: { value: "-1100" },
  })
  const alert = screen.getByText(m.positive)
  for (const label of [m.start, m.end]) {
    const field = screen.getByLabelText(label)
    expect(field.getAttribute("aria-invalid")).toBe("true")
    expect(field.getAttribute("aria-describedby")).toBe(alert.id)
  }
  fireEvent.change(screen.getByLabelText(m.end), { target: { value: "1200" } })
  expect(screen.queryByText(m.positive)).toBeNull()
  screen.getByText(m.crossing)
})
