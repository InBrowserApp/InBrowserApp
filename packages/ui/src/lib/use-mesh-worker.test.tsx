import { act, cleanup, renderHook } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { useMeshWorker } from "./use-mesh-worker"

afterEach(cleanup)

test("passes the prepared file to the worker and keeps the selected file in the result", async () => {
  const drawing = new File(["drawing"], "bracket.dwg")
  const prepared = new File(["geometry"], "intermediate.dxf")
  const worker = {
    postMessage: vi.fn(),
    terminate: vi.fn(),
    onmessage: (_event: MessageEvent<string>) => {},
  }
  const { result } = renderHook(() =>
    useMeshWorker<string>(
      async () => drawing,
      () => worker as unknown as Worker,
      (file) => ({ file, lang: "ja" }),
      async () => prepared
    )
  )

  await act(() => result.current.run(drawing))
  expect(worker.postMessage).toHaveBeenCalledWith({
    file: prepared,
    lang: "ja",
  })
  act(() => worker.onmessage(new MessageEvent("message", { data: "vector" })))
  expect(result.current.result).toMatchObject({ file: drawing, data: "vector" })
  expect(worker.terminate).toHaveBeenCalledOnce()
})

test("aborts pending preparation when another file is selected or the tool closes", async () => {
  const sample = new File(["sample"], "sample.dwg")
  const replacement = new File(["replacement"], "replacement.dwg")
  let complete!: (file: File) => void
  const pending = new Promise<File>((resolve) => {
    complete = resolve
  })
  const prepare = vi.fn((_file: File, _signal: AbortSignal) => pending)
  const createWorker = vi.fn<() => Worker>()
  const { result, unmount } = renderHook(() =>
    useMeshWorker(async () => sample, createWorker, undefined, prepare)
  )

  let first!: Promise<void>
  let second!: Promise<void>
  act(() => {
    first = result.current.run(sample)
    second = result.current.run(replacement)
  })
  expect(prepare.mock.calls[0]?.[1].aborted).toBe(true)
  expect(prepare.mock.calls[1]?.[1].aborted).toBe(false)

  unmount()
  expect(prepare.mock.calls[1]?.[1].aborted).toBe(true)

  complete(sample)
  await Promise.all([first, second])
  expect(createWorker).not.toHaveBeenCalled()
})
