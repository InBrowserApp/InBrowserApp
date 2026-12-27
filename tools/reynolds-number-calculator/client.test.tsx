import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import {
  calculate,
  example,
  defaults,
  type Values,
  type Fluid,
} from "./core/rey"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function flow(
  changes: Partial<Values> = {},
  fluid: Fluid = "kinematic",
  unit: Partial<Values> = {},
  lang = "en"
) {
  return calculate(
    { ...example, ...changes },
    { ...defaults, ...unit },
    fluid,
    lang
  )
}
test("uses room temperature water and air viscosities", () => {
  expect(flow({}, "water").result).toEqual({
    pipePrefix: "",
    re: "24,900.398",
    regime: "turbulent",
    nu: "1.004 cSt",
  })
  expect(flow({}, "air").result).toEqual({
    pipePrefix: "",
    re: "1,655.6291",
    regime: "laminar",
    nu: "15.1 cSt",
  })
})
test("classifies before rounding and includes both transition boundaries", () => {
  for (const length of ["2.3", "4"])
    expect(flow({ length }).result?.regime).toBe("transition")
  expect(flow({ length: "2.299999999" }).result).toMatchObject({
    pipePrefix: "<",
    re: "2,300",
    regime: "laminar",
  })
  expect(flow({ length: "4.000000001" }).result).toMatchObject({
    pipePrefix: ">",
    re: "4,000",
    regime: "turbulent",
  })
  expect(flow({ speed: "-0" }).result).toMatchObject({
    regime: "still",
    re: "0",
  })
})
test("keeps dynamic viscosity, density and mixed units consistent", () => {
  expect(
    flow({ length: "1", density: "1" }, "dynamic", {
      length: "in",
      density: "g/cm³",
      dynamic: "cP",
    }).result
  ).toEqual(flow({ length: "25.4" }).result)
  expect(
    flow({ speed: "60", length: "2", kinematic: "1" }, "kinematic", {
      speed: "ft/min",
      length: "ft",
      kinematic: "ft²/s",
    }).result?.re
  ).toBe("2")
  expect(
    flow({ length: "2.3", dynamic: "3", density: "3000" }, "dynamic").result?.re
  ).toBe("2,300")
})
test("reads localized units and switches to scientific notation for small values", () => {
  expect(flow({ speed: "０，５" }, "kinematic", {}, "de").result?.re).toBe(
    "12.500"
  )
  expect(flow({ speed: "0.000000001" }).result?.re).toBe("2.5E-5")
  expect(flow({ speed: "1000000" }).result?.re).toBe("2.5E10")
})
test("rejects bad inputs only for the selected fluid", () => {
  expect(
    flow({ speed: "-1", length: "-0", dynamic: "0", density: "x" }, "dynamic")
      .invalid
  ).toEqual(["speed", "length", "dynamic", "density"])
  for (const kinematic of ["0", "3e", "1".repeat(21), "1,000"])
    expect(flow({ kinematic }).invalid).toEqual(["kinematic"])
  expect(flow({ kinematic: "" })).toEqual({ invalid: [] })
  expect(flow({ kinematic: "x" }, "water").invalid).toEqual([])
})
test("resets measurements, hides pipe guidance and copies the selected inputs", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const set = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  set(m.fluid, "dynamic")
  set(m.density, "0")
  screen.getByText(m.positive)
  screen.getByRole("textbox", {
    name: m.density,
    description: "kg/m³ " + m.positive,
  })
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  set(m.density, "")
  screen.getByText(m.prompt)
  set(m.density, "1000")
  set(m.mean, "-1")
  screen.getByText(m.nonnegative)
  set(m.mean, "1")
  set(m.unit.replace("{field}", m.diameter), "in")
  screen.getByRole("textbox", { name: m.diameter, description: "in" })
  fireEvent.click(screen.getByText(m.general))
  screen.getByLabelText(m.speed)
  screen.getByLabelText(m.length)
  screen.getByText(m.other)
  expect(screen.queryByText(m.turbulent)).toBeNull()
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain("635,000")
  expect(writeText.mock.calls[0]![0]).not.toContain(m.regime)
  fireEvent.click(screen.getByText(m.pipe))
  screen.getByText(m.turbulent)
  set(m.fluid, "kinematic")
  set(m.unit.replace("{field}", m.kinematic), "m²/s")
  fireEvent.click(screen.getByText(m.reset))
  screen.getByText("24,900.398")
})
test("isolates copied quantities in RTL", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20661.004 cSt\u2069")
  )
})
test("accepts scientific viscosity values and formats extremes without overflow", () => {
  expect(
    flow({ kinematic: "1.004e-6" }, "kinematic", { kinematic: "m²/s" }).result
  ).toEqual(flow({}, "water").result)
  expect(
    flow({ kinematic: "1e−6" }, "kinematic", { kinematic: "m²/s" }, "de").result
  ).toEqual(flow({}, "kinematic", {}, "de").result)
  expect(flow({ speed: "1e300", length: "1e200" }).result?.re).toBe("1E503")
  expect(flow({ speed: "1e-300", length: "1e-200" }).result?.re).toBe("1E-497")
})

test("reserves rounded boundary hints for pipe flow", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.fluid), {
    target: { value: "kinematic" },
  })
  fireEvent.change(screen.getByLabelText(m.diameter), {
    target: { value: "2.299999999" },
  })
  screen.getByText("<2,300")
  fireEvent.click(screen.getByText(m.general))
  screen.getByText("2,300")
})
