import { getDesignKind } from "./design"
import {
  BBox,
  BoardViewer,
  KicadPCB,
  KicadSch,
  SchematicViewer,
  theme,
  type Viewer,
} from "./vendor/renderer.mjs"

async function initialize<T>(
  viewer: Viewer<T>,
  document: T,
  signal: AbortSignal,
  gl: WebGL2RenderingContext | null
) {
  function dispose() {
    viewer.dispose()
    gl?.getExtension("WEBGL_lose_context")?.loseContext()
  }

  let onAbort: (() => void) | undefined
  try {
    await viewer.setup()
    signal.throwIfAborted()
    await viewer.load(document)
    signal.throwIfAborted()
    const aborted = new Promise<never>((_, reject) => {
      onAbort = () => reject(signal.reason)
      signal.addEventListener("abort", onAbort, { once: true })
    })
    await Promise.race([viewer.loaded, aborted])
    signal.throwIfAborted()
  } catch (err) {
    dispose()
    throw err
  } finally {
    if (onAbort) signal.removeEventListener("abort", onAbort)
  }

  signal.addEventListener("abort", dispose, { once: true })
  return viewer
}

export async function openScene(
  canvas: HTMLCanvasElement,
  file: File,
  signal: AbortSignal
) {
  const text = await file.text()
  signal.throwIfAborted()
  const kind = getDesignKind(text)
  const board = kind === "board" ? new KicadPCB(file.name, text) : null
  const gl = board ? canvas.getContext("webgl2", { alpha: false }) : null
  if (board && !gl) return "webgl" as const

  const viewer = board
    ? await initialize(
        new BoardViewer(canvas, true, theme.board),
        board,
        signal,
        gl
      )
    : await initialize(
        new SchematicViewer(canvas, true, theme.schematic),
        new KicadSch(file.name, text),
        signal,
        null
      )

  const layers = (board?.layers ?? []).flatMap(
    ({ canonical_name: name, user_name }) => {
      const layer = viewer.layers.by_name(name)
      if (!layer) return []
      return [
        {
          name,
          label: user_name ?? name,
          color: layer.color.to_css(),
          visible: layer.visible,
          setVisible(visible: boolean) {
            layer.visible = visible
            viewer.draw()
          },
        },
      ]
    }
  )
  const drawingLayers = [...viewer.layers.in_order()].filter(
    (layer) => layer.name !== ":Grid" && layer.name !== ":DrawingSheet"
  )
  const boardOutline = viewer.layers.by_name("Edge.Cuts")?.bbox
  const bounds = boardOutline?.valid
    ? boardOutline
    : BBox.combine(drawingLayers.map((layer) => layer.bbox))
  const { camera } = viewer.viewport

  return {
    kind,
    layers,
    fit() {
      if (bounds.valid) {
        camera.bbox = bounds.grow(Math.max(bounds.w, bounds.h) * 0.08)
        viewer.draw()
      } else {
        viewer.zoom_to_page()
      }
    },
    zoom(factor: number) {
      camera.zoom = Math.min(190, Math.max(0.5, camera.zoom * factor))
      viewer.draw()
    },
    pan(x: number, y: number) {
      camera.center.x += x / camera.zoom
      camera.center.y += y / camera.zoom
      viewer.draw()
    },
  }
}
