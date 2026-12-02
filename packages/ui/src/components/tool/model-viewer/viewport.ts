import {
  AnimationMixer,
  Box3,
  Sphere,
  Color,
  DirectionalLight,
  GridHelper,
  Group,
  HemisphereLight,
  OrthographicCamera,
  Points,
  PointsMaterial,
  Scene,
  Vector3,
  WebGLRenderer,
} from "three"
import { OrbitControls } from "three/addons/controls/OrbitControls.js"
import { saveViewportPng } from "../../../lib/save-viewport-png"
import { createModelMeasurement } from "../../../lib/model-measurement"
import type { AnimationClip, Material, Mesh, Plane } from "three"
import type { OpenModel } from "./load-model"

export function createModelViewport(
  host: HTMLElement,
  {
    object,
    size,
    center,
    zUp,
    animations,
  }: Pick<OpenModel, "object" | "size" | "center" | "zUp" | "animations">,
  section?: Plane
) {
  const initialRadius = size.length() / 2 || 1
  let radius = initialRadius
  const renderer = new WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.domElement.className = "absolute inset-0 block"
  renderer.domElement.setAttribute("aria-hidden", "true")
  host.append(renderer.domElement)

  const scene = new Scene()
  const origin = new Group()
  origin.position.copy(center).negate()
  origin.add(object)
  scene.add(origin)
  const unclipped = new Map<Material, Plane[] | null>()
  if (section) {
    renderer.localClippingEnabled = true
    object.traverse((node) => {
      const { material } = node as Mesh
      if (!material) return
      for (const surface of Array.isArray(material) ? material : [material]) {
        if (unclipped.has(surface)) continue
        const original = surface.clippingPlanes
        unclipped.set(surface, original)
        surface.clippingPlanes = [...(original ?? []), section]
      }
    })
  }
  const grid = new GridHelper(radius * 7, 24)
  if (zUp) grid.rotation.x = Math.PI / 2
  grid.position[zUp ? "z" : "y"] = -(zUp ? size.z : size.y) / 2 - radius * 0.03
  grid.material.transparent = true
  grid.material.opacity = 0.22
  grid.material.depthWrite = false
  scene.add(grid)

  scene.add(new HemisphereLight(0xf3f7ff, 0x6a7893, 2))
  const key = new DirectionalLight(0xffffff, 2.2)
  const fill = new DirectionalLight(0x9acaff, 1.3)
  key.position.set(-3, 5, 8)
  fill.position.set(4, -2, 3)
  if (zUp) {
    key.position.applyAxisAngle(new Vector3(1, 0, 0), Math.PI / 2)
    fill.position.applyAxisAngle(new Vector3(1, 0, 0), Math.PI / 2)
  }
  scene.add(key, fill)

  const camera = new OrthographicCamera(
    -1,
    1,
    1,
    -1,
    radius * 0.001,
    radius * 60
  )
  if (zUp) camera.up.set(0, 0, 1)
  const direction = zUp ? new Vector3(1, -1, 0.86) : new Vector3(1, 0.86, 1)
  camera.position.copy(direction).setLength(radius * 6)
  const controls = new OrbitControls(camera, renderer.domElement)
  const measurement = createModelMeasurement(
    scene,
    renderer.domElement,
    camera,
    [object]
  )
  const mixer = animations?.length ? new AnimationMixer(object) : undefined
  let selectedClip: AnimationClip | undefined
  controls.minZoom = 0.12
  controls.maxZoom = 100
  controls.zoomToCursor = true
  controls.update()

  function render() {
    grid.visible =
      camera.position[zUp ? "z" : "y"] > grid.position[zUp ? "z" : "y"]
    measurement.resizeMarkers()
    renderer.render(scene, camera)
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = host
    if (!width || !height) return
    const aspect = width / height
    const halfHeight = (radius * 1.16) / Math.min(aspect, 1)
    camera.top = halfHeight
    camera.bottom = -halfHeight
    camera.left = -halfHeight * aspect
    camera.right = halfHeight * aspect
    camera.updateProjectionMatrix()
    renderer.setSize(width, height)
    render()
  }

  function applyTheme() {
    const color = new Color(
      document.documentElement.classList.contains("dark") ? 0x9aabc1 : 0x506985
    )
    grid.material.color.copy(color)
    render()
  }

  const observer = new ResizeObserver(resize)
  observer.observe(host)
  const theme = new MutationObserver(applyTheme)
  theme.observe(document.documentElement, { attributeFilter: ["class"] })
  controls.addEventListener("change", render)
  resize()
  applyTheme()
  return {
    canMeasure: measurement.canMeasure,
    refresh: render,
    setSectionEnabled(enabled: boolean) {
      if (!section || renderer.localClippingEnabled === enabled) return
      renderer.localClippingEnabled = enabled
      render()
    },
    fit() {
      const direction = camera.position.clone().sub(controls.target)
      controls.target.set(0, 0, 0)
      radius = initialRadius
      if (selectedClip) {
        const current = new Box3()
          .setFromObject(object, true)
          .getBoundingSphere(new Sphere())
        if (current.radius > 0 && Number.isFinite(current.radius)) {
          radius = current.radius
          controls.target.copy(current.center)
        }
      }
      camera.position.copy(controls.target).add(direction.setLength(radius * 6))
      camera.near = radius * 0.001
      camera.far = radius * 60
      camera.zoom = 1
      controls.update()
      resize()
    },
    zoom(factor: number) {
      controls.dollyIn(factor)
    },
    pan(x: number, y: number) {
      controls.pan(x, y)
    },
    rotate(x: number, y: number) {
      if (x) controls.rotateLeft(x)
      if (y) controls.rotateUp(y)
    },
    setWireframe(visible: boolean) {
      object.traverse((node) => {
        const { material } = node as Mesh
        if (!material) return
        for (const item of Array.isArray(material) ? material : [material]) {
          if ("wireframe" in item)
            (item as Material & { wireframe: boolean }).wireframe = visible
        }
      })
      render()
    },
    setPointSize(size: number) {
      if (
        object instanceof Points &&
        object.material instanceof PointsMaterial
      ) {
        object.material.size = size
        render()
      }
    },
    setPlayback(index: number, playing: boolean) {
      const clip = animations?.[index]
      if (!mixer || !clip) return
      if (selectedClip !== clip) {
        mixer.stopAllAction()
        mixer.clipAction(clip).reset().play()
        mixer.update(0)
        selectedClip = clip
      }
      if (playing) {
        let previousTime = performance.now()
        renderer.setAnimationLoop((time) => {
          mixer.update(Math.min((time - previousTime) / 1000, 0.1))
          previousTime = time
          render()
        })
      } else {
        renderer.setAnimationLoop(null)
      }
      render()
    },
    pick: measurement.pick,
    pickObject: measurement.pickObject,
    showMeasurement(points: Vector3[]) {
      measurement.show(points)
      render()
    },
    save(filename: string, label?: string) {
      render()
      return saveViewportPng(renderer.domElement, filename, {
        pixelRatio: renderer.getPixelRatio(),
        background: getComputedStyle(host).backgroundColor,
        label,
      })
    },
    dispose() {
      for (const [material, original] of unclipped)
        material.clippingPlanes = original
      renderer.setAnimationLoop(null)
      mixer?.stopAllAction()
      mixer?.uncacheRoot(object)
      observer.disconnect()
      theme.disconnect()
      controls.dispose()
      object.removeFromParent()
      grid.dispose()
      measurement.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    },
  }
}
