import { describe, expect, it } from "vitest"
import { parseRaw } from "./raw"
import { exportCsv, runs, sample } from "./waveform"

const encoder = new TextEncoder()
const header = (
  flags: string,
  rows: string,
  points: number,
  plot = "Transient Analysis",
  extra = ""
) =>
  [
    "Title: Example",
    `Plotname: ${plot}`,
    `Flags: ${flags}`,
    `No. Variables: ${rows.split("\n").length}`,
    `No. Points: ${points}`,
    extra,
    "Variables:",
    rows,
  ].join("\n")

const tran = "0 time time\n1 V(out) voltage\n2 I(R1) current"
const ac = "0 frequency frequency\n1 V(out) voltage"

function ascii(props: string, payload: string) {
  return encoder.encode(props + "\nValues:\n" + payload).buffer
}

function read(buffer: ArrayBuffer) {
  const result = parseRaw(buffer)
  if (!("data" in result)) throw new Error(JSON.stringify(result))
  return result.data
}

type Pair = [number, number?]
function binary(
  props: string,
  rows: Pair[][],
  options: {
    wide?: boolean
    bom?: boolean
    fast?: boolean
    complex?: boolean
    doubles?: boolean
  } = {}
) {
  const { wide, bom, fast, complex, doubles } = options
  const title = props + "\nBinary:\n"
  const text = wide ? title.replace(/\n/g, "\r\n") : title
  const prefix = wide
    ? Uint8Array.from([
        ...(bom ? [255, 254] : []),
        ...Array.from(text).flatMap((letter) => [letter.charCodeAt(0), 0]),
      ])
    : encoder.encode(text)
  const size = complex ? 16 : doubles ? 8 : 4
  const firstSize = Math.max(8, size)
  const count = rows[0]!.length
  const result = new Uint8Array(
    prefix.length + rows.length * (firstSize + (count - 1) * size)
  )
  result.set(prefix)
  const view = new DataView(result.buffer)
  let offset = prefix.length
  function write(point: number, variable: number) {
    const [real, imag] = rows[point]![variable]!
    const bytes = variable === 0 ? firstSize : size
    if (bytes === 4) view.setFloat32(offset, real, true)
    else view.setFloat64(offset, real, true)
    if (complex) view.setFloat64(offset + 8, imag!, true)
    offset += bytes
  }
  if (fast) {
    for (let variable = 0; variable < count; variable++)
      for (let point = 0; point < rows.length; point++) write(point, variable)
  } else {
    for (let point = 0; point < rows.length; point++)
      for (let variable = 0; variable < count; variable++)
        write(point, variable)
  }
  return result.buffer
}

describe("LTspice waveform storage", () => {
  it.each([
    { wide: true, fast: true, bom: true },
    { wide: true, fast: true },
    {},
  ])(
    "reads mixed-width, normal and Fast Access binary samples (%j)",
    (options) => {
      const flags = options.fast ? "real forward FastAccess" : "real forward"
      const data = read(
        binary(
          header(flags, tran, 3),
          [
            [[0], [5], [0.5]],
            [[-0.25], [4], [0.25]],
            [[0.5], [2], [0.125]],
          ],
          options
        )
      )
      expect(data.plot).toBe("Transient Analysis")
      expect(data.points).toBe(3)
      expect(data.x(1)).toBe(0.25)
      expect(data.real(1, 1)).toBe(4)
      expect(data.real(2, 2)).toBe(0.125)
      expect(data.imaginary(0, 1)).toBe(0)
    }
  )

  it("reads an all-double result and a scalar plot without an axis", () => {
    const scope = read(
      binary(
        header("real forward double", tran, 2),
        [
          [[0], [1.123456789], [0]],
          [[1e-12], [2.123456789], [1e-17]],
        ],
        { doubles: true }
      )
    )
    expect(scope.real(0, 1)).toBe(1.123456789)
    const scalar = read(
      binary(
        header(
          "real",
          "0 V(in) voltage\n1 V(out) voltage\n2 I(R1) current",
          1,
          "Operating Point"
        ),
        [[[1], [0.5], [0.00005]]]
      )
    )
    expect(scalar.axis).toBeUndefined()
    expect(scalar.x(0)).toBe(1)
    expect(sample(scalar, 0, 0, "magnitude")).toBe(1)
    expect(sample(scalar, 0, 1, "magnitude")).toBe(0.5)
    expect(sample(scalar, 0, 2, "magnitude")).toBeCloseTo(0.00005, 10)
  })

  it("reads interleaved complex binary data with pure frequency on the horizontal axis", () => {
    const data = read(
      binary(
        header("complex forward", ac, 2, "AC Analysis"),
        [
          [
            [100, 999],
            [3, 4],
          ],
          [
            [200, 999],
            [0, -1],
          ],
        ],
        { complex: true }
      )
    )
    expect(data.x(0)).toBe(100)
    expect(sample(data, 0, 1, "magnitude")).toBe(5)
    expect(sample(data, 1, 1, "phase")).toBe(-90)
  })

  it("reads ASCII with an axis, separate trace lines and repeated steps", async () => {
    const props = header(
      "real forward stepped",
      "0 time time\n1 V(out) voltage",
      6
    )
    const data = read(
      ascii(
        props,
        "0\t0\n\t1\n1\t0\n\t2\n2\t1\n\t3\n3\t0\n\t4\n4\t1\n\tNaN\n5\t2\n\t6"
      )
    )
    const steps = runs(data)
    expect(steps).toEqual([
      { start: 0, end: 3 },
      { start: 3, end: 6 },
    ])
    expect(await exportCsv(data, 1, steps[1]!).text()).toBe(
      '"time","V(out)"\r\n0,4\r\n1,\r\n2,6\r\n'
    )
  })

  it("reads complex ASCII with ordered fields and writes lossless complex columns", async () => {
    const data = read(
      ascii(
        header("complex forward", ac, 2, "AC Analysis"),
        "0 (1e3, 0)\n(3, -4)\n1 (2e3, 0)\n(0, 1)"
      )
    )
    expect(runs(data)).toEqual([{ start: 0, end: 2 }])
    expect(await exportCsv(data, 1, runs(data)[0]!).text()).toBe(
      '"frequency","V(out) (real)","V(out) (imaginary)"\r\n1000,3,-4\r\n2000,0,1\r\n'
    )
  })

  it("selects one run per point for a fixed-frequency stepped AC simulation", async () => {
    const data = read(
      ascii(
        header("complex forward stepped log", ac, 3, "AC Analysis"),
        "0 1e6,0 .1,0\n1 1e6,0 .3,0\n2 1e6,0 .2,0"
      )
    )
    expect(data.logarithmic).toBe(true)
    expect(runs(data)).toEqual([
      { start: 0, end: 1 },
      { start: 1, end: 2 },
      { start: 2, end: 3 },
    ])
    expect(await exportCsv(data, 1, runs(data)[1]!).text()).toBe(
      '"frequency","V(out) (real)","V(out) (imaginary)"\r\n1000000,0.3,0\r\n'
    )
  })

  it("keeps an ordinary multi-point run before a final singleton", () => {
    const data = read(
      ascii(
        header("real forward stepped", "0 time time\n1 V(out) voltage", 3),
        "0 0 0\n1 1 1\n2 0 2"
      )
    )
    expect(runs(data)).toEqual([
      { start: 0, end: 2 },
      { start: 2, end: 3 },
    ])
  })

  it("retains descending DC axis values and labels dangerous spreadsheet headers as text", async () => {
    const data = read(
      ascii(
        header(
          "real forward stepped",
          '0 V1 voltage\n1 =A"1 voltage',
          4,
          "DC transfer characteristic"
        ),
        "0 1 2\n1 -1 3\n2 1 4\n3 -1 5"
      )
    )
    expect(runs(data)).toEqual([
      { start: 0, end: 2 },
      { start: 2, end: 4 },
    ])
    expect(await exportCsv(data, 1, runs(data)[0]!).text()).toBe(
      '"V1","\'=A""1"\r\n1,2\r\n-1,3\r\n'
    )
  })

  it("handles a degenerate stepped result without an independent variable", async () => {
    const data = read(
      ascii(
        header("real stepped", "0 V(out) voltage", 1, "Operating Point"),
        "0 3"
      )
    )
    expect(runs(data)).toEqual([{ start: 0, end: 1 }])
    expect(await exportCsv(data, 0, runs(data)[0]!).text()).toBe(
      '"sample","V(out)"\r\n1,3\r\n'
    )
  })

  it("reads an axis even when an exported header omits the plot name", () => {
    const props = header("real", "0 time time\n1 V(out) voltage", 1).replace(
      "Plotname: Transient Analysis\n",
      ""
    )
    const data = read(ascii(props, "0 0.001 2"))
    expect(data.plot).toBe("")
    expect(data.x(0)).toBe(0.001)
  })
})

describe("rejecting malformed or unsupported RAW files", () => {
  const props = header("real forward", tran, 1)
  const built = binary(props, [[[0], [1], [1]]])
  it.each([
    [encoder.encode("invalid\n").buffer, "invalid"],
    [ascii("Title: Empty", "0 1 2 3"), "invalid"],
    [
      ascii(props.replace("No. Points: 1", "No. Points: -1"), "0 1 2 3"),
      "invalid",
    ],
    [
      ascii(props.replace("No. Variables: 3", "No. Variables: 0"), "0 1 2 3"),
      "invalid",
    ],
    [
      ascii(props.replace("No. Variables: 3", "No. Variables: 2"), "0 1 2 3"),
      "invalid",
    ],
    [ascii(props.replace("0 time time", "2 time time"), "0 1 2 3"), "invalid"],
    [
      ascii(props.replace("Flags: real forward", "Flags: unknown"), "0 1 2 3"),
      "unsupported",
    ],
    [
      ascii(
        header(
          "real forward",
          tran,
          1,
          "Transient Analysis",
          "Command: ngspice"
        ),
        "0 1 2 3"
      ),
      "unsupported",
    ],
    [ascii(header("real forward", "0 time time", 1), "0 1"), "invalid"],
    [ascii(props, "0 1"), "invalid"],
    [ascii(props, "9 1 2 3"), "invalid"],
    [ascii(props, "0 wrong 2 3"), "invalid"],
    [ascii(props, "0 1,0 2 3"), "invalid"],
    [built.slice(0, built.byteLength - 1), "invalid"],
  ] as const)("reports a %s data error", (buffer, error) => {
    expect(parseRaw(buffer)).toEqual({ error })
  })
})
