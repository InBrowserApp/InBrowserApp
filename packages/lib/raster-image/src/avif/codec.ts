import { WASI, File, OpenFile, ConsoleStdout } from "@bjorn3/browser_wasi_shim"
import codecUrl from "./codec.wasm?url"

export type Codec = {
  memory: WebAssembly.Memory
  malloc(size: number): number
  free(address: number): void
  writer_create(width: number, height: number, repetitions: number): number
  writer_add(writer: number, pixels: number, delay: number): number
  writer_finish(writer: number): number
  writer_size(writer: number): number
  writer_destroy(writer: number): void
  reader_create(input: number, size: number): number
  reader_info(reader: number): number
  reader_next(reader: number, pixels: number): number
  reader_destroy(reader: number): void
}

let codec: Promise<Codec> | undefined

async function instantiateCodec() {
  const fds = [
    new OpenFile(new File([])),
    ConsoleStdout.lineBuffered(console.log),
    ConsoleStdout.lineBuffered(console.warn),
  ]
  const wasi = new WASI([], [], fds)
  const response = await fetch(codecUrl)
  const { instance } = await WebAssembly.instantiate(
    await response.arrayBuffer(),
    {
      wasi_snapshot_preview1: wasi.wasiImport,
    }
  )
  const exports = instance.exports as Codec
  wasi.initialize({ exports })
  return exports
}

function loadCodec() {
  return (codec ??= instantiateCodec())
}

export async function avifEncoder(
  width: number,
  height: number,
  plays: number
) {
  const wasm = await loadCodec()
  const size = width * height * 4
  const pixels = wasm.malloc(size)
  if (!pixels) throw new Error("failed")
  const writer = wasm.writer_create(width, height, plays === 0 ? -1 : plays - 1)
  if (!writer) {
    wasm.free(pixels)
    throw new Error("failed")
  }

  return {
    addFrame(context: OffscreenCanvasRenderingContext2D, duration: number) {
      const frame = context.getImageData(0, 0, width, height)
      new Uint8ClampedArray(wasm.memory.buffer, pixels, size).set(frame.data)
      if (!wasm.writer_add(writer, pixels, Math.max(1, Math.round(duration)))) {
        throw new Error("failed")
      }
    },
    finish() {
      const output = wasm.writer_finish(writer)
      if (!output) throw new Error("failed")
      const size = wasm.writer_size(writer)
      const bytes = new Uint8Array(wasm.memory.buffer, output, size).slice()
      return new Blob([bytes], { type: "image/avif" })
    },
    close() {
      wasm.writer_destroy(writer)
      wasm.free(pixels)
    },
  }
}

export async function openAvif(buffer: ArrayBuffer) {
  const wasm = await loadCodec()
  const input = wasm.malloc(buffer.byteLength)
  if (!input) throw new Error("failed")
  new Uint8Array(wasm.memory.buffer, input, buffer.byteLength).set(
    new Uint8Array(buffer)
  )
  const reader = wasm.reader_create(input, buffer.byteLength)
  if (!reader) {
    wasm.free(input)
    throw new Error("invalid")
  }

  // reader_info returns this layout from codec.c. Reading it before allocating
  // another buffer avoids keeping a view across WASM memory growth.
  const info = new Int32Array(wasm.memory.buffer, wasm.reader_info(reader), 9)
  const [
    codedWidth,
    codedHeight,
    x,
    y,
    width,
    height,
    count,
    repeats,
    orientation,
  ] = Array.from(info) as [
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
  ]
  const stride = codedWidth * 4
  const size = stride * codedHeight
  const pixels = wasm.malloc(size)
  if (!pixels) {
    wasm.reader_destroy(reader)
    wasm.free(input)
    throw new Error("failed")
  }

  return {
    width,
    height,
    count,
    repeats,
    orientation,
    next() {
      const delay = wasm.reader_next(reader, pixels)
      if (delay < 0) throw new Error("invalid")

      const scanned = new Uint8ClampedArray(wasm.memory.buffer, pixels, size)
      if (width === codedWidth && height === codedHeight) {
        return { delay, image: new ImageData(scanned.slice(), width, height) }
      }
      const cropped = new ImageData(width, height)
      const rowBytes = width * 4
      for (let row = 0; row < height; row++) {
        const start = (y + row) * stride + x * 4
        cropped.data.set(
          scanned.subarray(start, start + rowBytes),
          row * rowBytes
        )
      }
      return { delay, image: cropped }
    },
    close() {
      wasm.reader_destroy(reader)
      wasm.free(pixels)
      wasm.free(input)
    },
  }
}
