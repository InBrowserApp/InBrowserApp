import { useEffect, useRef, useState } from "react"
import { Scan } from "@workspace/ui/icons"
import { createModelViewport } from "@workspace/ui/model-viewport"
import { Button } from "@workspace/ui/components/ui/button"
import {
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  Vector3,
} from "three"
import { axisIndexes, midpoint } from "./geometry"
import type { Axis, Operation, Source } from "./geometry"
import type Messages from "./messages/en.json"

function createPreview(
  host: HTMLElement,
  source: Source,
  cut: Extract<Operation, { kind: "cut" }> | undefined,
  axis: Axis
) {
  const scene = new Group()
  const size = new Vector3(
    ...axisIndexes.map((index) => source.max[index] - source.min[index])
  )
  const span = Math.max(size.x, size.y, size.z, 1e-8)
  const geometries: BufferGeometry[] = []
  const materials: (MeshStandardMaterial | MeshBasicMaterial)[] = []
  const pieces = new Group()
  scene.add(pieces)

  function addPart(positions: Float32Array, color: number, offset = 0) {
    const geometry = new BufferGeometry()
    geometry.setAttribute("position", new BufferAttribute(positions, 3))
    geometry.computeVertexNormals()
    geometries.push(geometry)
    const material = new MeshStandardMaterial({
      color,
      side: DoubleSide,
      roughness: 0.75,
    })
    materials.push(material)
    const part = new Mesh(geometry, material)
    part.position.setComponent(axis, offset)
    pieces.add(part)
  }

  if (cut) {
    addPart(cut.positive.positions, 0x659ce8, span * 0.1)
    addPart(cut.negative.positions, 0xe6a655, -span * 0.1)
    size.setComponent(axis, size.getComponent(axis) + span * 0.2)
  } else addPart(source.positions, 0x659ce8)
  const surface = new PlaneGeometry(span * 1.18, span * 1.18)
  const blue = new MeshBasicMaterial({
    color: 0x287fb3,
    transparent: true,
    opacity: 0.26,
    side: DoubleSide,
    depthWrite: false,
  })
  geometries.push(surface)
  materials.push(blue)
  const plane = new Mesh(surface, blue)
  plane.visible = false
  scene.add(plane)

  function release() {
    geometries.forEach((geometry) => geometry.dispose())
    materials.forEach((material) => material.dispose())
  }
  try {
    const viewport = createModelViewport(host, {
      object: scene,
      size,
      center: new Vector3(),
      zUp: true,
    })
    return {
      ...viewport,
      update(section?: { axis: Axis; position: number }) {
        plane.visible = Boolean(section)
        if (section) {
          const { axis: index, position } = section
          plane.rotation.set(
            index === 1 ? Math.PI / 2 : 0,
            index === 0 ? Math.PI / 2 : 0,
            0
          )
          plane.position
            .set(0, 0, 0)
            .setComponent(
              index,
              position - midpoint(source.min[index], source.max[index])
            )
        }
        viewport.refresh()
      },
      dispose() {
        viewport.dispose()
        release()
      },
    }
  } catch (error) {
    release()
    throw error
  }
}

export default function Preview({
  source,
  cut,
  axis,
  position,
  messages: m,
}: {
  source: Source
  cut?: Extract<Operation, { kind: "cut" }>
  axis: Axis
  position?: number
  messages: typeof Messages
}) {
  const host = useRef<HTMLDivElement>(null)
  const viewport = useRef<ReturnType<typeof createPreview>>(null)
  const [failed, setFailed] = useState(false)
  const resultAxis = cut ? axis : 2

  useEffect(() => {
    if (!host.current) return
    try {
      viewport.current = createPreview(host.current, source, cut, resultAxis)
    } catch {
      setFailed(true)
    }
    return () => {
      viewport.current?.dispose()
      viewport.current = null
    }
  }, [source, cut, resultAxis])

  useEffect(() => {
    viewport.current?.update(
      position === undefined || cut ? undefined : { axis, position }
    )
  }, [axis, cut, position, source])

  return (
    <div className="relative min-w-0 overflow-hidden rounded-lg border bg-muted/55">
      <div
        ref={host}
        role="region"
        aria-label={m.preview}
        aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The preview supports keyboard orbit controls.
        tabIndex={0}
        dir="ltr"
        onKeyDown={(event) => {
          const x =
            Number(event.key === "ArrowRight") -
            Number(event.key === "ArrowLeft")
          const y =
            Number(event.key === "ArrowDown") - Number(event.key === "ArrowUp")
          if (!x && !y) return
          event.preventDefault()
          viewport.current?.rotate(0.18 * x, 0.18 * y)
        }}
        className="relative h-64 touch-none outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset md:h-96"
      />
      {failed ? (
        <p
          className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-muted-foreground"
          role="status"
        >
          {m.previewFailed}
        </p>
      ) : (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="absolute start-2 top-2"
          onClick={() => viewport.current?.fit()}
        >
          <Scan data-icon="inline-start" aria-hidden="true" />
          {m.fit}
        </Button>
      )}
    </div>
  )
}
