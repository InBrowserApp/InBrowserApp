import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import example from "@tool/bpmn-viewer/example?raw"
import Editor from "./client"
import { readBpmnFile } from "./document"
import m from "./messages/en.json"
import { createModeler, exportXml, fitDiagram } from "./modeler"

const fake = vi.hoisted(() => {
  const canvas = { resized: vi.fn(), zoom: vi.fn(() => 1), viewbox: vi.fn() }
  const stack = {
    canUndo: vi.fn(() => false),
    canRedo: vi.fn(() => false),
    undo: vi.fn(),
    redo: vi.fn(),
  }
  const modeler = {
    importXML: vi.fn(async (_xml: string) => {}),
    createDiagram: vi.fn(async () => {}),
    getDefinitions: vi.fn(),
    saveSVG: vi.fn(async () => ({ svg: "<svg />" })),
    on: vi.fn((_event: string, _listener: () => void) => {}),
    destroy: vi.fn(),
  }
  return { modeler, canvas, stack }
})

vi.mock("./modeler", () => ({
  createModeler: vi.fn(async () => fake),
  fitDiagram: vi.fn(),
  exportXml: vi.fn(async () => "<definitions />"),
}))
vi.mock("./document", () => ({
  readBpmnFile: vi.fn((file: File) => file.text()),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

beforeEach(() => {
  vi.clearAllMocks()
  fake.stack.canUndo.mockReturnValue(false)
  fake.stack.canRedo.mockReturnValue(false)
})

afterEach(cleanup)

const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })

async function expectReady() {
  await waitFor(() => expect(button(m.open).disabled).toBe(false))
}

test("offers the editable example, exports both formats, and restores it after New", async () => {
  const { unmount } = render(<Editor labels={m} />)
  expect(screen.getByRole("status").textContent).toBe(m.loading)
  await expectReady()
  expect(fake.modeler.importXML).toHaveBeenCalledWith(
    expect.stringContaining("Review request")
  )
  fireEvent.click(button(m.save))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "approval-process.bpmn"
    )
  )
  expect(await vi.mocked(downloadBlob).mock.lastCall![0].text()).toBe(
    "<definitions />"
  )
  fireEvent.click(button(m.exportSvg))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "approval-process.svg"
    )
  )
  fireEvent.click(button(m.newDiagram))
  await waitFor(() => expect(button(m.undo).disabled).toBe(false))
  expect(fake.modeler.createDiagram).toHaveBeenCalledOnce()
  fireEvent.click(button(m.undo))
  await waitFor(() =>
    expect(fake.modeler.importXML).toHaveBeenLastCalledWith("<definitions />")
  )
  await expectReady()
  fireEvent.click(button(m.example))
  await waitFor(() =>
    expect(fake.modeler.importXML).toHaveBeenLastCalledWith(example)
  )
  unmount()
  expect(fake.modeler.destroy).toHaveBeenCalledOnce()
})

test("reopens a local XML, preserves the diagram on import failure, and keeps the file name", async () => {
  const { container } = render(<Editor labels={m} />)
  await expectReady()
  const input = container.querySelector('input[type="file"]')!
  const choose = (name: string, content: string) =>
    fireEvent.change(input, { target: { files: [new File([content], name)] } })
  fireEvent.click(button(m.open))
  const changed = example.replace("Review request", "Review the application")
  choose("sample-process.xml", changed)
  await waitFor(() =>
    expect(fake.modeler.importXML).toHaveBeenLastCalledWith(changed)
  )
  await expectReady()

  vi.mocked(readBpmnFile).mockRejectedValueOnce(
    new Error("Missing BPMN diagram layout")
  )
  choose("missing-layout.bpmn", "<definitions />")
  expect((await screen.findByRole("alert")).textContent).toBe(m.openError)
  expect(fake.modeler.importXML).toHaveBeenLastCalledWith(changed)

  fake.modeler.importXML.mockRejectedValueOnce(
    new Error("Invalid before import")
  )
  choose("invalid.bpmn", example)
  expect((await screen.findByRole("alert")).textContent).toBe(m.openError)
  expect(fake.modeler.importXML).toHaveBeenLastCalledWith(example)

  fake.modeler.getDefinitions
    .mockReturnValueOnce({ original: true })
    .mockReturnValueOnce({ original: false })
  fake.modeler.importXML.mockRejectedValueOnce(
    new Error("Missing diagram layout")
  )
  choose("broken.bpmn", example)
  expect((await screen.findByRole("alert")).textContent).toBe(m.openError)
  expect(fake.modeler.importXML).toHaveBeenLastCalledWith("<definitions />")
  fireEvent.click(button(m.save))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "sample-process.bpmn"
    )
  )
  expect(screen.queryByRole("alert")).toBeNull()
})

test("exposes the command stack and zoom and supports retrying downloads", async () => {
  render(<Editor labels={m} />)
  await expectReady()
  const changed = fake.modeler.on.mock.calls[0]![1] as () => void
  fake.stack.canUndo.mockReturnValue(true)
  fake.stack.canRedo.mockReturnValue(true)
  act(changed)
  fireEvent.click(button(m.undo))
  fireEvent.click(button(m.redo))
  expect(fake.stack.undo).toHaveBeenCalledOnce()
  expect(fake.stack.redo).toHaveBeenCalledOnce()
  fireEvent.click(button(m.zoomOut))
  fireEvent.click(button(m.zoomIn))
  fireEvent.click(button(m.fit))
  expect(fake.canvas.zoom).toHaveBeenCalledWith(0.8, "auto")
  expect(fake.canvas.zoom).toHaveBeenCalledWith(1.25, "auto")
  expect(fitDiagram).toHaveBeenCalled()
  vi.mocked(exportXml).mockRejectedValueOnce(new Error("Save failed"))
  fireEvent.click(button(m.save))
  expect((await screen.findByRole("alert")).textContent).toBe(m.saveError)
  fireEvent.click(button(m.save))
  await waitFor(() => expect(downloadBlob).toHaveBeenCalled())
  expect(screen.queryByRole("alert")).toBeNull()
})

test("reports startup failure with disabled modeling actions", async () => {
  vi.mocked(createModeler).mockRejectedValueOnce(
    new Error("Modeler unavailable")
  )
  render(<Editor labels={m} />)
  expect((await screen.findByRole("alert")).textContent).toBe(m.startError)
  expect(button(m.save).disabled).toBe(true)
  expect(screen.queryByRole("status")).toBeNull()
})

test("disposes a modeler that finishes loading after the user navigates away", async () => {
  const { unmount } = render(<Editor labels={m} />)
  unmount()
  await waitFor(() => expect(fake.modeler.destroy).toHaveBeenCalledOnce())
  expect(fake.modeler.importXML).not.toHaveBeenCalled()
})
