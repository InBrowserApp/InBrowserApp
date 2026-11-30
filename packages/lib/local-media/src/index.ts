// oxlint-disable-next-line import/default -- Vite returns the emitted worker URL.
import classWorkerURL from "@ffmpeg/ffmpeg/worker?worker&url"
import coreURL from "@ffmpeg/core?url"
import compressedWasmURL from "@ffmpeg/core/wasm?gzip-url"

export async function openLocalMedia(file: File, signal: AbortSignal) {
  if (import.meta.env.SSR)
    throw new Error("Media processing requires a browser")
  const { FFmpeg, FFFSType } = await import("@ffmpeg/ffmpeg")
  signal.throwIfAborted()
  const ffmpeg = new FFmpeg()
  const close = () => {
    signal.removeEventListener("abort", close)
    ffmpeg.terminate()
  }
  signal.addEventListener("abort", close, { once: true })
  let wasmURL: string | undefined
  try {
    const response = await fetch(compressedWasmURL, { signal })
    if (!response.ok || !response.body)
      throw new Error("FFmpeg download failed")
    const wasm = response.body.pipeThrough(new DecompressionStream("gzip"))
    wasmURL = URL.createObjectURL(
      await new Response(wasm, {
        headers: { "Content-Type": "application/wasm" },
      }).blob()
    )
    signal.throwIfAborted()
    await ffmpeg.load({ classWorkerURL, coreURL, wasmURL })
    const directory = "/input"
    const name = "source"
    await ffmpeg.createDir(directory)
    const mounted = await ffmpeg.mount(
      FFFSType.WORKERFS,
      { blobs: [{ name, data: file }] },
      directory
    )
    if (!mounted) throw new Error("Could not open media")
    return { ffmpeg, input: `${directory}/${name}`, close }
  } catch (error) {
    close()
    throw error
  } finally {
    if (wasmURL) URL.revokeObjectURL(wasmURL)
  }
}
