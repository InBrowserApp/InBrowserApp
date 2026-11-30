import { useEffect, useRef, useState } from "react"
import { disposeModel } from "@workspace/model-mesh/dispose"
import { Scan, LayoutGrid } from "@workspace/ui/icons"
import { Button } from "@workspace/ui/components/ui/button"
import { createModelViewport } from "@workspace/ui/model-viewport"
import {
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshStandardMaterial,
  Vector3,
} from "three"
import type { MeshSource } from "./model"
import type Messages from "./messages/en.json"

const rotation: Record<string, [number, number]> = {
  ArrowLeft: [0.14, 0],
  ArrowRight: [-0.14, 0],
  ArrowUp: [0, -0.14],
  ArrowDown: [0, 0.14],
}

function openPreview(host: HTMLElement, source: MeshSource) {
  const object = new Group()
  const material = new MeshStandardMaterial({
    color: 0x659ce8,
    roughness: 0.75,
    side: DoubleSide,
    flatShading: true,
  })
  const positions = new BufferAttribute(source.positions, 3)
  function mesh(indices: Uint32Array) {
    const geometry = new BufferGeometry()
    geometry.setAttribute("position", positions)
    geometry.setIndex(new BufferAttribute(indices, 1))
    return new Mesh(geometry, material)
  }
  const original = mesh(source.indices)
  object.add(original)
  let simplified: ReturnType<typeof mesh> | undefined
  try {
    const view = createModelViewport(host, {
      object,
      size: new Vector3(...source.size),
      center: new Vector3(),
      zUp: source.format === "stl",
    })
    return {
      ...view,
      setReduced(indices: Uint32Array | undefined) {
        simplified?.removeFromParent()
        // The original mesh still owns the shared position buffer.
        simplified?.geometry.deleteAttribute("position")
        simplified?.geometry.dispose()
        simplified = indices ? mesh(indices) : undefined
        if (simplified) object.add(simplified)
      },
      show(reduced: boolean) {
        original.visible = !reduced || !simplified
        if (simplified) simplified.visible = reduced
        view.refresh()
      },
      dispose() {
        view.dispose()
        disposeModel(object)
      },
    }
  } catch (error) {
    disposeModel(object)
    throw error
  }
}

export default function Preview({
  source,
  reduced,
  resultId,
  messages: m,
}: {
  source: MeshSource
  reduced?: Uint32Array
  resultId?: number
  messages: typeof Messages
}) {
  const host = useRef<HTMLDivElement>(null)
  const [view, setView] = useState<ReturnType<typeof openPreview>>()
  const [failed, setFailed] = useState(false)
  const [originalSelection, setOriginalSelection] = useState<number>()
  const [wireframe, setWireframe] = useState(false)
  const showReduced = reduced !== undefined && originalSelection !== resultId

  useEffect(() => {
    if (!host.current) return
    try {
      const current = openPreview(host.current, source)
      setView(current)
      return () => current.dispose()
    } catch {
      setFailed(true)
      return undefined
    }
  }, [source])
  useEffect(() => view?.setReduced(reduced), [view, reduced])
  useEffect(() => view?.show(showReduced), [view, reduced, showReduced])
  useEffect(() => view?.setWireframe(wireframe), [view, wireframe])

  return (
    <div className="min-w-0 overflow-hidden rounded-lg border">
      {failed ? (
        <p role="status" className="p-4 text-sm text-muted-foreground">
          {m.previewFailed}
        </p>
      ) : (
        <div className="flex flex-wrap items-center gap-1.5 border-b p-2">
          {reduced && (
            <div className="flex flex-wrap rounded-md bg-muted p-0.5">
              <Button
                type="button"
                size="sm"
                variant={showReduced ? "ghost" : "outline"}
                aria-pressed={!showReduced}
                onClick={() => setOriginalSelection(resultId)}
              >
                {m.original}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={showReduced ? "outline" : "ghost"}
                aria-pressed={showReduced}
                onClick={() => setOriginalSelection(undefined)}
              >
                {m.simplified}
              </Button>
            </div>
          )}
          <Button
            className="ms-auto"
            type="button"
            size="sm"
            variant="ghost"
            disabled={!view}
            onClick={() => view?.fit()}
            aria-label={m.fit}
            title={m.fit}
          >
            <Scan aria-hidden="true" />
          </Button>
          <Button
            type="button"
            size="sm"
            variant={wireframe ? "secondary" : "ghost"}
            disabled={!view}
            aria-pressed={wireframe}
            onClick={() => setWireframe(!wireframe)}
          >
            <LayoutGrid data-icon="inline-start" aria-hidden="true" />
            {m.wireframe}
          </Button>
        </div>
      )}
      <div
        ref={host}
        hidden={failed}
        role="region"
        aria-label={m.preview}
        aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The mesh preview supports keyboard orbiting.
        tabIndex={view ? 0 : -1}
        onKeyDown={(event) => {
          const delta = rotation[event.key]
          if (!view || !delta) return
          event.preventDefault()
          view.rotate(...delta)
        }}
        className="relative h-60 touch-none bg-muted/55 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:h-[25rem]"
      />
    </div>
  )
}
