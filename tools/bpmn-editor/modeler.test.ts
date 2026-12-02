import { expect, test, vi } from "vitest"
import { createModeler, exportXml, fitDiagram, translateLabel } from "./modeler"

test("uses the localized palette string and preserves missing template parameters", () => {
  expect(
    translateLabel(
      { "Create {type}": "Ajouter {type} {extra}" },
      "Create {type}",
      { type: "un événement" }
    )
  ).toBe("Ajouter un événement {extra}")
  expect(translateLabel({}, "Task")).toBe("Task")
})

test("leaves the palette clear while fitting a wide diagram", () => {
  const viewbox = vi.fn(() => ({
    inner: { x: 100, y: 100, width: 500, height: 200 },
    outer: { x: 0, y: 0, width: 400, height: 400 },
  }))
  fitDiagram({ resized: vi.fn(), zoom: vi.fn(), viewbox }, 110)
  expect(viewbox).toHaveBeenLastCalledWith({
    x: -160,
    y: -200,
    width: 800,
    height: 800,
  })
})

test("waits for a measured canvas, including while the browser starts layout", () => {
  const viewbox = vi.fn(() => ({
    inner: { x: 0, y: 0, width: 500, height: 200 },
    outer: { x: 0, y: 0, width: 0, height: 400 },
  }))
  fitDiagram({ resized: vi.fn(), zoom: vi.fn(), viewbox }, 10)
  expect(viewbox).toHaveBeenCalledOnce()
})

const modeler = vi.hoisted(() => ({
  get: vi.fn(),
  on: vi.fn(),
  options: vi.fn(),
}))
vi.mock("bpmn-js/lib/Modeler", () => ({
  default: class Modeler {
    get = modeler.get
    on = modeler.on
    constructor(options: object) {
      modeler.options(options)
    }
  },
}))

test("uses the viewport to keep context actions reachable at the right and bottom edges", async () => {
  const host = document.createElement("div")
  Object.defineProperties(host, {
    clientWidth: { value: 350 },
    clientHeight: { value: 420 },
  })
  let contextLeft = 322
  const contextPad = document.createElement("div")
  contextPad.className = "djs-context-pad open"
  Object.defineProperties(contextPad, {
    offsetLeft: { get: () => contextLeft },
    offsetTop: { value: 390 },
    offsetWidth: { value: 70 },
    offsetHeight: { value: 45 },
  })
  host.appendChild(contextPad)
  const schedule = vi.fn(async (task: () => void) => task())
  modeler.get.mockImplementation((name: string) =>
    name === "scheduler" ? { schedule } : undefined
  )
  await createModeler(host, { "Create task": "Créer une tâche" })
  expect(modeler.options).toHaveBeenCalledWith(
    expect.objectContaining({ container: host })
  )
  const listener = modeler.on.mock.calls.find(([events]) =>
    Array.isArray(events)
  )?.[2]
  listener()
  expect(schedule).toHaveBeenCalledWith(
    expect.any(Function),
    "bpmnEditor.contextPad"
  )
  expect(contextPad.style.translate).toBe("-48px -21px")
  const selected = document.createElement("div")
  selected.className = "djs-element selected"
  selected.getBoundingClientRect = () => new DOMRect(270, 380, 40, 20)
  host.appendChild(selected)
  listener()
  expect(contextPad.style.translate).toBe("-128px -21px")
  selected.getBoundingClientRect = () => new DOMRect(65, 380, 40, 20)
  listener()
  expect(contextPad.style.translate).toBe("-48px -21px")
  contextLeft = 90
  listener()
  expect(contextPad.style.translate).toBe("0px -21px")

  const opened = modeler.on.mock.calls.find(
    ([event]) => event === "popupMenu.opened"
  )?.[1]
  opened()
  const popup = document.createElement("div")
  popup.className = "djs-popup"
  popup.getBoundingClientRect = () =>
    new DOMRect(window.innerWidth - 30, window.innerHeight - 20, 300, 370)
  host.appendChild(popup)
  opened()
  expect(popup.style.translate).toBe("-276px -356px")
})

test("serializes editable BPMN XML and surfaces a missing result", async () => {
  const saveXML = vi
    .fn()
    .mockResolvedValueOnce({ xml: "<definitions />" })
    .mockResolvedValueOnce({})
  await expect(exportXml({ saveXML })).resolves.toBe("<definitions />")
  expect(saveXML).toHaveBeenCalledWith({ format: true })
  await expect(exportXml({ saveXML })).rejects.toThrow("Missing BPMN XML")
})
