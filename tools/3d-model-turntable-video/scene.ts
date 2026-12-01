import {
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from "three"
import { cameraDistance, orbitPosition, verticalFov } from "./core/orbit"
import { backgrounds } from "./settings"
import type { OpenModel } from "@workspace/ui/model-viewer-loader"
import type { Dimensions, Settings } from "./settings"

export function createTurntable(canvas: HTMLCanvasElement, model: OpenModel) {
  const renderer = new WebGLRenderer({ canvas, antialias: true })
  const scene = new Scene()
  const background = new Color()
  scene.background = background
  const pivot = new Group()
  const origin = new Group()
  origin.position.copy(model.center).negate()
  origin.add(model.object)
  pivot.add(origin)
  pivot.scale.setScalar(2 / model.size.length())
  scene.add(pivot)

  const key = new DirectionalLight(0xffffff, 2.4)
  const fill = new DirectionalLight(0xb4d1ff, 1.3)
  key.position.set(4, 6, 3)
  fill.position.set(-4, 1, -3)
  scene.add(key, fill, new HemisphereLight(0xf4f7ff, 0x8493ab, 2))

  const camera = new PerspectiveCamera(verticalFov, 1, 0.01, 100)
  let distance = 0
  let elevation = 0

  return {
    configure({ width, height }: Dimensions, options: Settings) {
      if (canvas.width !== width || canvas.height !== height)
        renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      distance = cameraDistance(camera.aspect)
      elevation = options.elevation
      background.setHex(backgrounds[options.background])
      pivot.rotation.x = options.axis === "Z" ? -Math.PI / 2 : 0
    },
    render(turn: number) {
      camera.position.set(...orbitPosition(turn, elevation, distance))
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
    },
    dispose() {
      model.object.removeFromParent()
      renderer.dispose()
    },
  }
}

export type Turntable = ReturnType<typeof createTurntable>
