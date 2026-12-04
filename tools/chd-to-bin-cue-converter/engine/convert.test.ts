import { afterEach, beforeEach, expect, test, vi } from "vitest"

import { convertChd } from "./convert"

class TestWorker {
  static latest: TestWorker | undefined
  onmessage: ((event: { data: unknown }) => void) | undefined
  onerror: (() => void) | undefined
  onmessageerror: (() => void) | undefined
  postMessage = vi.fn()
  terminate = vi.fn()

  constructor() {
    TestWorker.latest = this
  }

  send(data: unknown) {
    this.onmessage?.({ data })
  }
}

const engine = new Uint8Array([0, 97, 115, 109])
const fetchWasm = vi.fn(async () => new Response(engine))

beforeEach(() => {
  TestWorker.latest = undefined
  vi.stubGlobal("fetch", fetchWasm)
  vi.stubGlobal("Worker", TestWorker)
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

function start(name = "CD.chd", controller = new AbortController()) {
  const file = new File(["test chd"], name)
  return { file, result: convertChd(file, controller.signal), controller }
}

async function workerReady() {
  await vi.waitFor(() =>
    expect(TestWorker.latest?.postMessage).toHaveBeenCalled()
  )
  return TestWorker.latest!
}

test.each([
  ["-北港 demo.CHD", "-北港 demo"],
  ['Interview "Summer".chd', "Interview _Summer_"],
  ["NUL.chd", "_NUL"],
  [".chd", "disc"],
])("generates matching BIN and CUE names for %s", async (original, stem) => {
  const { file, result } = start(original)
  const worker = await workerReady()
  const binName = stem + ".bin"
  const cueName = stem + ".cue"
  const cueText = `FILE "${binName}" BINARY\n`
  expect(worker.postMessage).toHaveBeenCalledWith(
    {
      type: "run",
      outMode: "mem",
      wasmBytes: expect.any(ArrayBuffer),
      inputs: [{ name: "source.chd", blob: file }],
      args: [
        "extractcd",
        "-i",
        "/in/source.chd",
        "-o",
        "./" + cueName,
        "-ob",
        "./" + binName,
      ],
    },
    [expect.any(ArrayBuffer)]
  )
  worker.send({ type: "progress" })
  worker.send({
    type: "done",
    code: 0,
    outputs: [
      { name: cueName, blob: new Blob([cueText]) },
      { name: binName, blob: new Blob(["CD tracks"]) },
    ],
  })
  const [bin, cue] = await result
  expect([bin.name, cue.name]).toEqual([binName, cueName])
  expect(await cue.text()).toBe(cueText)
  expect(await bin.text()).toBe("CD tracks")
  expect(worker.terminate).toHaveBeenCalledOnce()
})

test("terminates the worker on cancellation", async () => {
  const { result, controller } = start()
  const worker = await workerReady()
  controller.abort()
  await expect(result).rejects.toMatchObject({ name: "AbortError" })
  expect(worker.terminate).toHaveBeenCalledOnce()
})

test("honors cancellation before starting the worker", async () => {
  const controller = new AbortController()
  controller.abort()
  await expect(start("CD.chd", controller).result).rejects.toMatchObject({
    name: "AbortError",
  })
  expect(fetchWasm).not.toHaveBeenCalled()
  expect(TestWorker.latest).toBeUndefined()
})

test("reports a failed engine download without starting the worker", async () => {
  fetchWasm.mockResolvedValueOnce(new Response(null, { status: 503 }))
  await expect(start().result).rejects.toThrow("Could not load chdman.")
  expect(TestWorker.latest).toBeUndefined()
})

test.each([
  { type: "fatal" },
  { type: "stage-request" },
  { type: "done", code: -1 },
])("reports engine failures and terminates (%j)", async (message) => {
  const { result } = start()
  const worker = await workerReady()
  worker.send(message)
  await expect(result).rejects.toThrow("Could not extract a CD")
  expect(worker.terminate).toHaveBeenCalledOnce()
})

test("reports a worker messaging failure", async () => {
  const { result } = start()
  const worker = await workerReady()
  worker.onmessageerror?.()
  await expect(result).rejects.toThrow("Could not extract a CD")
  expect(worker.terminate).toHaveBeenCalledOnce()
})

test("rejects an incomplete output pair", async () => {
  const { result } = start()
  const worker = await workerReady()
  worker.send({
    type: "done",
    code: 0,
    outputs: [{ name: "CD.bin", blob: new Blob(["CD tracks"]) }],
  })
  await expect(result).rejects.toThrow("The BIN/CUE pair is incomplete.")
  expect(worker.terminate).toHaveBeenCalledOnce()
})
