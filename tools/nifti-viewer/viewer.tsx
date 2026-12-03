import { useEffect, useRef, useState } from "react"
import { NVImage, Niivue, SHOW_RENDER, SLICE_TYPE } from "@niivue/niivue"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { ViewControls, VolumeControls } from "./controls"
import type { Coordinates, Mode } from "./controls"
import { readVolumeInfo } from "./header"
import type { VolumeInfo } from "./header"
import type { Messages } from "./types"

const modes = {
  allPlanes: SLICE_TYPE.MULTIPLANAR,
  axial: SLICE_TYPE.AXIAL,
  coronal: SLICE_TYPE.CORONAL,
  sagittal: SLICE_TYPE.SAGITTAL,
}

type Result = { info: VolumeInfo; slices: Coordinates }
type LoadError = "invalid" | "unsupported" | "renderError"

function currentPosition(engine: Niivue): Coordinates {
  const voxel = engine.frac2vox(engine.scene.crosshairPos)
  return [voxel[0], voxel[1], voxel[2]]
}

export default function Viewer({
  file,
  lang,
  messages: m,
  onReady,
}: {
  file: File
  lang: string
  messages: Messages
  onReady: (file: File | null) => void
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const engine = useRef<Niivue | null>(null)
  const [result, setResult] = useState<Result | LoadError>()
  const [position, setPosition] = useState<Coordinates>([0, 0, 0])
  const [mode, setMode] = useState<Mode>(() =>
    window.matchMedia("(max-width: 639px)").matches ? "axial" : "allPlanes"
  )
  const initialMode = useRef(mode)

  useEffect(() => {
    const target = canvas.current!
    let disposed = false
    let viewer: Niivue | undefined
    function fail(error: LoadError) {
      if (disposed) return
      setResult(error)
      onReady(null)
    }

    async function open() {
      let info: VolumeInfo
      let image: NVImage
      try {
        info = await readVolumeInfo(file)
        if (disposed) return
        if (!info.volume) return fail("unsupported")
        const source = /\.nii(?:\.gz)?$/i.test(file.name)
          ? file
          : new File([file], "volume.nii")
        image = await NVImage.loadFromFile({
          file: source,
          trustCalMinMax: false,
          ignoreZeroVoxels: true,
        })
        if (!image.img || image.img.length < info.voxelCount || !image.dimsRAS)
          return fail("invalid")
        if (info.affine && image.hdr) {
          image.hdr.affine = info.affine
          image.calculateRAS()
        }
      } catch {
        return fail("invalid")
      }
      if (disposed) return
      const slices: Coordinates = [
        image.dimsRAS[1]!,
        image.dimsRAS[2]!,
        image.dimsRAS[3]!,
      ]
      try {
        viewer = new Niivue({
          sliceType: modes[initialMode.current],
          multiplanarShowRender: SHOW_RENDER.NEVER,
          isColorbar: false,
          isRuler: false,
          isOrientCube: false,
          showAllOrientationMarkers: true,
          isOrientationTextVisible: info.orientation,
          isForceMouseClickToVoxelCenters: true,
          crosshairColor: [0.48, 0.8, 1, 0.6],
          crosshairWidth: 0.7,
          tileMargin: 8,
          dragAndDropEnabled: false,
          viewModeHotKey: "",
          clipPlaneHotKey: "",
          cycleClipPlaneHotKey: "",
          loadingText: m.loading,
          logLevel: "error",
        })
        await viewer.attachToCanvas(target, false)
        if (disposed) return
        const maxTexture = viewer.gl.getParameter(
          viewer.gl.MAX_3D_TEXTURE_SIZE
        ) as number
        if (slices.some((count) => count > maxTexture))
          return fail("renderError")
        viewer.addVolume(image)
        engine.current = viewer
        const active = viewer
        active.onLocationChange = () => {
          if (!disposed) setPosition(currentPosition(active))
        }
        setPosition(currentPosition(active))
        setResult({ info, slices })
        onReady(file)
      } catch {
        fail("renderError")
      }
    }

    const contextLost = () => fail("renderError")
    target.addEventListener("webglcontextlost", contextLost)
    void open()
    return () => {
      disposed = true
      target.removeEventListener("webglcontextlost", contextLost)
      engine.current = null
      if (viewer) {
        viewer.cleanup()
        target
          .getContext("webgl2")
          ?.getExtension("WEBGL_lose_context")
          ?.loseContext()
      }
    }
  }, [file, m.loading, onReady])

  const ready = typeof result === "object" ? result : null

  function changeMode(next: Mode) {
    setMode(next)
    engine.current?.setSliceType(modes[next])
  }

  function changePosition(axis: number, voxel: number) {
    const active = engine.current
    if (!active) return
    const move: Coordinates = [0, 0, 0]
    move[axis] = voxel - currentPosition(active)[axis]!
    active.moveCrosshairInVox(...move)
  }

  function reset() {
    const active = engine.current
    if (!ready || !active) return
    const [x, y, z] = currentPosition(active)
    const [width, height, depth] = ready.slices
    active.moveCrosshairInVox(
      Math.floor(width / 2) - x,
      Math.floor(height / 2) - y,
      Math.floor(depth / 2) - z
    )
  }

  return (
    <>
      {ready && (
        <ViewControls
          mode={mode}
          orientation={ready.info.orientation}
          messages={m}
          onMode={changeMode}
          onReset={reset}
        />
      )}
      <div
        className={
          ready
            ? "relative min-h-44 flex-1 overflow-hidden bg-black"
            : "relative h-56 bg-muted/15"
        }
      >
        <canvas
          ref={canvas}
          role="img"
          aria-label={m.reader}
          aria-hidden={!ready}
          className={ready ? "absolute inset-0" : "invisible absolute inset-0"}
        />
        {!result && (
          <p
            role="status"
            className="absolute inset-0 flex items-center justify-center gap-2 p-5 text-sm"
          >
            <Spinner aria-hidden="true" />
            {m.loading}
          </p>
        )}
        {typeof result === "string" && (
          <Alert
            variant="destructive"
            className="absolute inset-x-3 top-3 w-auto"
          >
            <AlertDescription>{m[result]}</AlertDescription>
          </Alert>
        )}
      </div>
      {ready && (
        <VolumeControls
          mode={mode}
          info={ready.info}
          slices={ready.slices}
          position={position}
          lang={lang}
          messages={m}
          onSlice={changePosition}
        />
      )}
    </>
  )
}
