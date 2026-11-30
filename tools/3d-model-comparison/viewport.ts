import {
  DirectionalLight,
  Group,
  HemisphereLight,
  OrthographicCamera,
  Scene,
  WebGLRenderer,
} from "three"
import { OrbitControls } from "three/addons/controls/OrbitControls.js"
import { dimensionsInMillimeters, millimetersPerUnit } from "./core/scale"

import type { SourceUnit } from "./core/scale"
import type { ComparisonModel } from "./load-comparison"

export type ComparisonSide = { model?: ComparisonModel; unit: SourceUnit }
export type ComparisonPair = [ComparisonSide, ComparisonSide]

function createStage() {
  const scene = new Scene()
  const frame = new Group()
  const content = new Group()
  frame.add(content)
  scene.add(frame, new HemisphereLight(0xf3f7ff, 0x6a7893, 2))
  const key = new DirectionalLight(0xffffff, 2.2)
  const fill = new DirectionalLight(0x9acaff, 1.3)
  key.position.set(-3, 5, 8)
  fill.position.set(4, -2, 3)
  scene.add(key, fill)
  return { scene, frame, content }
}

export function createComparisonViewport(host: HTMLElement) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true })
  renderer.domElement.className = "absolute inset-0 block size-full touch-none"
  renderer.domElement.setAttribute("aria-hidden", "true")
  host.append(renderer.domElement)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.autoClear = false

  const stages = [createStage(), createStage()]
  const rtl = getComputedStyle(host).direction === "rtl"
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.001, 60)
  camera.position.set(1, 0.86, 1).setLength(6)
  const controls = new OrbitControls(camera, renderer.domElement)
  controls.minZoom = 0.12
  controls.maxZoom = 100
  controls.update()
  let width = 0
  let height = 0
  let radius = 1

  function render() {
    if (!width || !height) return
    const pane = width / 2
    renderer.setScissorTest(false)
    renderer.clear()
    renderer.setScissorTest(true)
    stages.forEach(({ scene }, index) => {
      const x = (rtl ? 1 - index : index) * pane
      renderer.setViewport(x, 0, pane, height)
      renderer.setScissor(x, 0, pane, height)
      renderer.render(scene, camera)
    })
  }

  function frameProjection() {
    if (!width || !height) return
    const aspect = width / 2 / height
    const halfHeight = (radius * 1.12) / Math.min(1, aspect)
    camera.top = halfHeight
    camera.bottom = -halfHeight
    camera.left = -halfHeight * aspect
    camera.right = halfHeight * aspect
    camera.updateProjectionMatrix()
    render()
  }

  function resize() {
    width = host.clientWidth
    height = host.clientHeight
    if (!width || !height) return
    renderer.setSize(width, height, false)
    frameProjection()
  }

  function fit() {
    const direction = camera.position.clone().sub(controls.target)
    controls.target.set(0, 0, 0)
    camera.position.copy(direction.setLength(radius * 6))
    camera.near = radius * 0.001
    camera.far = radius * 60
    camera.zoom = 1
    frameProjection()
    controls.update()
  }

  controls.addEventListener("change", render)
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  resize()

  return {
    fit,
    setModels(sides: ComparisonPair) {
      radius = 0
      stages.forEach(({ frame, content }, index) => {
        const { model, unit } = sides[index]!
        content.clear()
        if (!model) return
        content.position.copy(model.center).negate()
        content.add(model.object)
        frame.rotation.x = model.zUp ? -Math.PI / 2 : 0
        frame.scale.setScalar(millimetersPerUnit[unit])
        radius = Math.max(
          radius,
          Math.hypot(...dimensionsInMillimeters(model.size, model.zUp, unit)) /
            2
        )
      })
      if (radius === 0) radius = 1
      fit()
    },
    zoom(factor: number) {
      controls.dollyIn(factor)
    },
    rotate(horizontal: number, vertical: number) {
      if (horizontal) controls.rotateLeft(horizontal)
      if (vertical) controls.rotateUp(vertical)
    },
    pan(horizontal: number, vertical: number) {
      controls.pan(horizontal, vertical)
    },
    dispose() {
      observer.disconnect()
      controls.dispose()
      stages.forEach(({ content }) => content.clear())
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    },
  }
}
