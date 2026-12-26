import { expect, test, vi } from "vitest"
import { clearNotebook } from "./clear"

const doc = { nbformat: 4, nbformat_minor: 5, metadata: {}, cells: [] }
const cell = {
  cell_type: "code",
  source: "x=2",
  metadata: {},
  execution_count: null,
  outputs: [],
}
const file = (text: string) => new File([text], "report.ipynb")
const clean = (data: unknown) => clearNotebook(file(JSON.stringify(data)))

test("changes only code outputs and counts, preserving original bytes around edits", async () => {
  const cells = [
    {
      cell_type: "markdown",
      id: "intro",
      source: ["![plot](attachment:p.png)"],
      metadata: { outputs: [{}] },
      attachments: { "p.png": { "image/png": "data" } },
    },
    {
      ...cell,
      id: "one",
      source: ['print("🔒")'],
      metadata: { execution_count: 3, widgets: {} },
      execution_count: 0,
      outputs: [{ data: { text: ["log"] } }, { traceback: ["private"] }],
    },
    { ...cell, id: "two", execution_count: 3 },
    { cell_type: "raw", source: "secret", metadata: {} },
  ]
  const serialize = (cells: unknown[]) =>
    JSON.stringify({ ...doc, metadata: { n: "BIG" }, cells }, null, 1)
      .replace('"BIG"', "90071992547409933")
      .replaceAll('"outputs"', '"out\\u0070uts"')
  const result = await clearNotebook(file(serialize(cells)))
  if (typeof result === "string") throw Error(result)
  expect(result).toMatchObject({ counts: 2, outputs: 2, widgets: false })
  const text = await result.blob.text()
  expect(text).toBe(
    serialize(
      cells.map((c) =>
        c.cell_type === "code"
          ? { ...c, execution_count: null, outputs: [] }
          : c
      )
    )
  )
  expect(await clearNotebook(file(text))).toBe("empty")
})
test("removes only the root widget state in any property position", async () => {
  const widgets = { data: { outputs: [1] }, more: [] }
  for (const metadata of [
    { widgets },
    { widgets, a: 1 },
    { a: 1, widgets, b: 2 },
    { a: [1, 2], widgets },
  ]) {
    const result = await clean({ ...doc, metadata })
    if (typeof result === "string") throw Error(result)
    expect(result.widgets).toBe(true)
    expect(JSON.parse(await result.blob.text())).toEqual({
      ...doc,
      metadata: { ...metadata, widgets: undefined },
    })
  }
})
test("rejects incomplete or unsupported inputs", async () => {
  for (const data of [
    null,
    {},
    { ...doc, nbformat: 3 },
    { ...doc, metadata: { widgets: [] } },
    ...[
      null,
      { ...cell, source: [1] },
      { ...cell, execution_count: -1 },
      { ...cell, outputs: {} },
      { ...cell, cell_type: "other" },
    ].map((c) => ({ ...doc, cells: [c] })),
  ])
    expect(await clean(data)).toBe("failed")
  expect(await clean(doc)).toBe("empty")
  expect(await clean({ ...doc, cells: Array(100000).fill(null) })).toBe("limit")
  expect(await clearNotebook({ size: 64 * 1024 ** 2 + 1 } as File)).toBe(
    "limit"
  )
})
test("worker reports bad encoding, JSON, and ambiguous keys", async () => {
  const postMessage = vi.fn()
  vi.stubGlobal("self", { postMessage })
  try {
    await import("../worker")
    for (const f of [
      file("{"),
      file('{"cells":[],' + JSON.stringify(doc).slice(1)),
      new File([new Uint8Array([255])], "bad"),
    ]) {
      await self.onmessage!(new MessageEvent("message", { data: f }))
      expect(postMessage).toHaveBeenLastCalledWith("failed")
    }
    await self.onmessage!(
      new MessageEvent("message", { data: file(JSON.stringify(doc)) })
    )
    expect(postMessage).toHaveBeenLastCalledWith("empty")
  } finally {
    vi.unstubAllGlobals()
  }
})
test("leaves unrelated fields with the same names intact", async () => {
  const input = {
    ...doc,
    cells: [{ cell_type: "raw", source: "note", metadata: {}, outputs: [1] }],
    metadata: { custom: { outputs: [2] }, widgets: {} },
  }
  const result = await clearNotebook(file(JSON.stringify(input, null, 2)))
  if (typeof result === "string") throw Error(result)
  expect(JSON.parse(await result.blob.text())).toEqual({
    ...input,
    metadata: { custom: { outputs: [2] } },
  })
})
test("bounds dense output and deeply nested metadata before building a JSON tree", async () => {
  const dense = JSON.stringify({
    ...doc,
    cells: [{ ...cell, outputs: [{ data: { "application/json": "dense" } }] }],
  }).replace('"dense"', "[" + "0,".repeat(500000) + "0]")
  expect(await clearNotebook(file(dense))).toBe("limit")
  const deep = "[".repeat(130) + "0" + "]".repeat(130)
  expect(
    await clearNotebook(
      file(JSON.stringify(doc).replace("{}", '{"nested":' + deep + "}"))
    )
  ).toBe("limit")
})

test("preserves a null widget placeholder without removing adjacent metadata", async () => {
  const metadata = { widgets: null, next: { keep: true } }
  const result = await clean({
    ...doc,
    metadata,
    cells: [{ ...cell, execution_count: 42 }],
  })
  if (typeof result === "string") throw Error(result)
  expect(result.widgets).toBe(false)
  expect(JSON.parse(await result.blob.text())).toEqual({
    ...doc,
    metadata,
    cells: [cell],
  })
})
