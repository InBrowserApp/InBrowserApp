import {
  CompressedTexture,
  DataTexture,
  LinearFilter,
  Mesh,
  NearestFilter,
  NoColorSpace,
  OrthographicCamera,
  PlaneGeometry,
  RGBA_S3TC_DXT1_Format,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three"
import type { CompressedPixelFormat, Texture } from "three"
import { readTextureHeader, TextureError } from "./header"
import type { TextureHeader } from "./header"

async function loadTexture(
  bytes: ArrayBuffer,
  header: TextureHeader,
  renderer: WebGLRenderer
) {
  if (header.format === "DDS") {
    const { encoding, width, height } = header
    if (
      encoding !== "BGRA8" &&
      !renderer.extensions.has("WEBGL_compressed_texture_s3tc")
    ) {
      throw new TextureError("renderError")
    }
    const { DDSLoader } = await import("three/addons/loaders/DDSLoader.js")
    const { format, mipmaps } = new DDSLoader().parse(bytes, false)
    const level = mipmaps[0]
    if (!level) throw new TextureError("invalid")
    if (encoding === "BGRA8") return new DataTexture(level.data, width, height)
    // DXT1 can store one-bit alpha when its block uses the three-color mode.
    const compressedFormat =
      encoding === "DXT1"
        ? RGBA_S3TC_DXT1_Format
        : (format as CompressedPixelFormat)
    return new CompressedTexture(mipmaps, width, height, compressedFormat)
  }

  const { KTX2Loader } = await import("three/addons/loaders/KTX2Loader.js")
  const loader = new KTX2Loader().setWorkerLimit(1).detectSupport(renderer)
  try {
    return await new Promise<Texture>((resolve, reject) =>
      loader.parse(bytes, resolve, reject)
    )
  } finally {
    loader.dispose()
  }
}

export function createTexturePreview(canvas: HTMLCanvasElement) {
  let renderer: WebGLRenderer
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true })
  } catch {
    throw new TextureError("renderError")
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  const scene = new Scene()
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 2)
  camera.position.z = 1
  const geometry = new PlaneGeometry(2, 2)
  const uniforms = {
    map: { value: null as Texture | null },
    flipX: { value: false },
    flipY: { value: true },
    alphaOnly: { value: false },
    premultiplied: { value: false },
    convertColor: { value: false },
    uvScale: { value: new Vector2(1, 1) },
    uvInset: { value: new Vector2() },
  }
  const material = new ShaderMaterial({
    transparent: true,
    uniforms,
    vertexShader: `
      uniform bool flipX;
      uniform bool flipY;
      varying vec2 textureUv;
      void main() {
        textureUv = vec2(flipX ? 1.0 - uv.x : uv.x, flipY ? 1.0 - uv.y : uv.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D map;
      uniform bool alphaOnly;
      uniform bool premultiplied;
      uniform bool convertColor;
      uniform vec2 uvScale;
      uniform vec2 uvInset;
      varying vec2 textureUv;
      void main() {
        vec2 uv = clamp(textureUv * uvScale, uvInset, uvScale - uvInset);
        vec4 pixel = texture2D(map, uv);
        if (alphaOnly) {
          gl_FragColor = vec4(vec3(pixel.a), 1.0);
        } else {
          if (premultiplied && pixel.a > 0.0) pixel.rgb /= pixel.a;
          gl_FragColor = pixel;
          if (convertColor) {
            #include <colorspace_fragment>
          }
        }
      }
    `,
  })
  scene.add(new Mesh(geometry, material))
  let texture: Texture | undefined
  let closed = false

  return {
    async open(file: File) {
      const bytes = await file.arrayBuffer()
      if (closed) return
      const header = readTextureHeader(
        bytes,
        renderer.capabilities.maxTextureSize
      )
      const image = await loadTexture(bytes, header, renderer)
      if (closed) {
        image.dispose()
        return
      }
      texture = image
      uniforms.map.value = image
      uniforms.flipX.value = header.flipX
      uniforms.flipY.value = header.flipY
      uniforms.premultiplied.value = header.premultiplied
      uniforms.convertColor.value = image.colorSpace !== NoColorSpace
      const level = image.mipmaps?.[0]
      if (level) {
        // Basis transcoding can add pixels to complete the outer blocks.
        const { width, height } = level
        uniforms.uvScale.value.set(header.width / width, header.height / height)
        uniforms.uvInset.value.set(
          header.width === width ? 0 : 0.5 / width,
          header.height === height ? 0 : 0.5 / height
        )
      }
      image.premultiplyAlpha = false
      image.minFilter = LinearFilter
      image.magFilter = NearestFilter
      image.needsUpdate = true
      renderer.setSize(1, 1, false)
      renderer.render(scene, camera)
      const gl = renderer.getContext()
      if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) {
        throw new TextureError("renderError")
      }
      return header
    },
    draw(width: number, height: number, alpha: boolean) {
      if (!texture) return
      renderer.setSize(width, height)
      uniforms.alphaOnly.value = alpha
      renderer.render(scene, camera)
    },
    dispose() {
      closed = true
      texture?.dispose()
      material.dispose()
      geometry.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
