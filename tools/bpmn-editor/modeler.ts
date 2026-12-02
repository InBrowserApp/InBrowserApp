import type Modeler from "bpmn-js/lib/Modeler"

import "bpmn-js/dist/assets/diagram-js.css"
import "bpmn-js/dist/assets/bpmn-js.css"
import "bpmn-js/dist/assets/bpmn-font/css/bpmn.css"
import "./canvas.css"

type Bounds = { x: number; y: number; width: number; height: number }
type Canvas = {
  resized(): void
  viewbox(): { inner: Bounds; outer: Bounds }
  viewbox(box: Bounds): void
  zoom(): number
  zoom(scale: number, center: "auto"): number
}
type CommandStack = {
  canUndo(): boolean
  canRedo(): boolean
  undo(): void
  redo(): void
}

export function translateLabel(
  labels: Readonly<Record<string, string>>,
  template: string,
  replacements: Readonly<Record<string, string>> = {}
) {
  const label = labels[template] ?? template
  return label.replace(
    /\{([^}]+)\}/g,
    (token, key: string) => replacements[key] ?? token
  )
}

export async function createModeler(
  container: HTMLElement,
  labels: Readonly<Record<string, string>>
) {
  const { default: BpmnModeler } = await import("bpmn-js/lib/Modeler")
  const modeler = new BpmnModeler({
    container,
    zoomScroll: { enabled: false },
    additionalModules: [
      {
        translate: [
          "value",
          (template: string, replacements?: Record<string, string>) =>
            translateLabel(labels, template, replacements),
        ],
      },
    ],
  })
  keepModelerControlsVisible(modeler, container)
  return {
    modeler,
    canvas: modeler.get<Canvas>("canvas"),
    stack: modeler.get<CommandStack>("commandStack"),
  }
}

export type EditorEngine = Awaited<ReturnType<typeof createModeler>>

export function fitDiagram(canvas: Canvas, paletteWidth: number) {
  const { inner, outer } = canvas.viewbox()
  const margin = 20
  const width = outer.width - paletteWidth - 2 * margin
  const height = outer.height - 2 * margin
  if (!inner.width || !inner.height || width <= 0 || height <= 0) return
  const scale = Math.min(1, width / inner.width, height / inner.height)
  const viewWidth = outer.width / scale
  const viewHeight = outer.height / scale
  canvas.viewbox({
    x: inner.x + (inner.width - viewWidth - paletteWidth / scale) / 2,
    y: inner.y + (inner.height - viewHeight) / 2,
    width: viewWidth,
    height: viewHeight,
  })
}

export async function exportXml(modeler: Pick<Modeler, "saveXML">) {
  const { xml } = await modeler.saveXML({ format: true })
  if (xml === undefined) throw new Error("Missing BPMN XML")
  return xml
}

function keepModelerControlsVisible(modeler: Modeler, container: HTMLElement) {
  const scheduler = modeler.get<{
    schedule(task: () => void, id: string): Promise<unknown>
  }>("scheduler")
  // Use the modeler's scheduler so the native position is written first.
  modeler.on(["contextPad.open", "canvas.viewbox.changed"], 500, () => {
    void scheduler.schedule(() => {
      const pad = container.querySelector<HTMLElement>(".djs-context-pad.open")
      if (!pad) return
      const x = fitContextPadX(pad, container)
      const y = fitOffset(
        pad.offsetTop,
        pad.offsetHeight,
        container.clientHeight
      )
      pad.style.translate = `${x}px ${y}px`
    }, "bpmnEditor.contextPad")
  })
  modeler.on("popupMenu.opened", () => {
    void scheduler.schedule(() => {
      const popup = container.querySelector<HTMLElement>(".djs-popup")
      if (!popup) return
      const { left, top, width, height } = popup.getBoundingClientRect()
      const x = fitOffset(left, width, window.innerWidth)
      const y = fitOffset(top, height, window.innerHeight)
      popup.style.translate = `${x}px ${y}px`
    }, "bpmnEditor.popup")
  })
}

function fitContextPadX(pad: HTMLElement, container: HTMLElement) {
  const x = fitOffset(pad.offsetLeft, pad.offsetWidth, container.clientWidth)
  if (x >= 0) return x
  const selected = container.querySelector(".djs-element.selected")
  if (!selected) return x
  const left =
    selected.getBoundingClientRect().left -
    container.getBoundingClientRect().left -
    pad.offsetWidth -
    6
  return left >= 6 ? left - pad.offsetLeft : x
}

function fitOffset(position: number, size: number, available: number) {
  const inset = 6
  const closest = Math.max(inset, Math.min(available - size - inset, position))
  return closest - position
}
