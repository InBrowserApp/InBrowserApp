import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import type { WorkerRequest, WorkerResponse } from "./types"

const viewport = vi.hoisted(() => ({
  fit: vi.fn(),
  zoom: vi.fn(),
  rotate: vi.fn(),
  pan: vi.fn(),
  refresh: vi.fn(),
  pickObject: vi.fn(),
  dispose: vi.fn(),
}))
const create = vi.hoisted(() => vi.fn())
vi.mock("@workspace/ui/model-viewport", () => ({ createModelViewport: create }))

const workers: ReaderWorker[] = []
class ReaderWorker {
  onmessage?: (event: { data: WorkerResponse }) => void
  onmessageerror?: () => void
  onerror?: (event: Event) => void
  postMessage = vi.fn<(message: WorkerRequest) => void>()
  terminate = vi.fn()
  constructor() {
    workers.push(this)
  }
  deliver(data: WorkerResponse) {
    act(() => this.onmessage?.({ data }))
  }
}

beforeEach(() => {
  vi.resetAllMocks()
  workers.length = 0
  vi.stubGlobal("Worker", ReaderWorker)
  create.mockReturnValue(viewport)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const messages = {
  ...m,
  focus: "Enter full screen",
  exitFocus: "Exit full screen",
}
const button = (name: string) => screen.getByRole("button", { name })
const model: WorkerResponse = {
  type: "model",
  model: {
    schema: "IFC4",
    geometries: new Map([
      [
        1,
        {
          vertices: new Float32Array([
            0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0,
          ]),
          indices: new Uint32Array([0, 1, 2]),
        },
      ],
    ]),
    placements: [1, 2].map((elementId) => ({
      elementId,
      geometryId: 1,
      color: [1, 1, 1, 1],
      transform: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
    })),
  },
}
function open(filename: string) {
  const file = new File([filename], filename)
  fireEvent.change(screen.getByLabelText(m.open), { target: { files: [file] } })
  return workers.at(-1)!
}

test("opens the example and keeps properties in sync with the latest selection", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce(new Response("IFC")))
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(button(m.example))
  await waitFor(() =>
    expect(workers[0]?.postMessage).toHaveBeenCalledWith({
      type: "open",
      file: expect.objectContaining({ name: "garden-studio.ifc" }),
    })
  )
  const worker = workers[0]!
  worker.deliver(model)
  const canvas = await screen.findByRole("region", { name: m.viewport })
  await waitFor(() => expect(create).toHaveBeenCalledOnce())
  fireEvent.click(button(m.fit))
  fireEvent.click(button(m.zoomIn))
  fireEvent.click(button(m.zoomOut))
  fireEvent.keyDown(canvas, { key: "ArrowRight" })
  fireEvent.keyDown(canvas, { key: "ArrowRight", shiftKey: true })
  fireEvent.keyDown(canvas, { key: "=" })
  fireEvent.keyDown(canvas, { key: "-" })
  fireEvent.keyDown(canvas, { key: "Tab" })
  expect(viewport.fit).toHaveBeenCalledOnce()
  expect(viewport.zoom.mock.calls).toEqual([[0.8], [1.25], [0.8], [1.25]])
  expect(viewport.rotate).toHaveBeenCalledWith(-0.14, 0)
  expect(viewport.pan).toHaveBeenCalledOnce()

  viewport.pickObject
    .mockReturnValueOnce({ userData: { elementId: 1 } })
    .mockReturnValueOnce({ userData: { elementId: 2 } })
  fireEvent.keyDown(canvas, { key: "Enter" })
  fireEvent.keyDown(canvas, { key: "Enter" })
  expect(worker.postMessage).toHaveBeenLastCalledWith({
    type: "inspect",
    id: 2,
  })
  expect(screen.getByText(m.loadingProperties)).toBeTruthy()
  worker.deliver({
    type: "element",
    id: 1,
    info: { type: "IfcWall", sets: [] },
  })
  expect(screen.queryByText("IfcWall")).toBeNull()
  worker.deliver({
    type: "element",
    id: 2,
    info: {
      type: "IfcSlab",
      name: "Floor",
      globalId: "abc",
      sets: [
        {
          name: "Qto_SlabBaseQuantities",
          values: [{ name: "Width", value: "0.24" }],
        },
      ],
    },
  })
  expect(screen.getByText("Floor")).toBeTruthy()
  expect(screen.getByText("0.24")).toBeTruthy()
  fireEvent.keyDown(canvas, { key: "Enter" })
  expect(screen.getByText(m.selectElement)).toBeTruthy()
  fireEvent.click(button(m.clear))
  expect(viewport.dispose).toHaveBeenCalledOnce()
  expect(worker.terminate).toHaveBeenCalledOnce()
})

test("allows file replacement after read and WebGL failures", async () => {
  render(<Client messages={messages} lang="en" />)
  const unreadable = open("broken.ifc")
  unreadable.deliver({ type: "invalid" })
  expect(screen.getByText(m.invalid)).toBeTruthy()
  create.mockImplementationOnce(() => {
    throw new Error("No WebGL")
  })
  const failed = open("retry.ifc")
  failed.deliver(model)
  expect(await screen.findByText(m.renderError)).toBeTruthy()
  expect(unreadable.terminate).toHaveBeenCalledOnce()
  expect(button(m.replace)).toBeTruthy()
  const success = open("working.ifc")
  success.deliver(model)
  await screen.findByRole("region", { name: m.viewport })
})

test("keeps file upload available when the example fails to load", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValueOnce(new Response(null, { status: 404 }))
  )
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(button(m.example))
  expect(await screen.findByText(m.exampleError)).toBeTruthy()
  expect(button(m.open)).toBeTruthy()
})
