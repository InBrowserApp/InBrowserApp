import { beforeEach, expect, test, vi } from "vitest"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { openReader } from "./reader"

const mock = vi.hoisted(() => ({
  loadViewerStyles: vi.fn(),
  createViewer: vi.fn(),
  getDocument: vi.fn(),
  destroy: vi.fn(),
  setDocument: vi.fn(),
  setLinkDocument: vi.fn(),
  goToDestination: vi.fn(),
  dispatch: vi.fn(),
  events: new Map<string, (event?: unknown) => void>(),
  viewer: {
    currentPageNumber: 1,
    currentScale: 1,
    currentScaleValue: "",
    pagesRotation: 0,
    update: vi.fn(),
    pdfDocument: null as unknown,
  },
}))
vi.mock("pdfjs-dist", () => ({
  getDocument: mock.getDocument,
  GlobalWorkerOptions: {},
  AnnotationEditorType: { DISABLE: -1 },
  AnnotationMode: { ENABLE: 1, ENABLE_FORMS: 2 },
  PasswordResponses: { INCORRECT_PASSWORD: 2 },
}))
vi.mock("./pdf-assets", () => ({ PdfAssets: class {} }))
vi.mock("./viewer-styles", () => ({
  loadViewerStyles: mock.loadViewerStyles,
}))
vi.mock("pdfjs-dist/web/pdf_viewer.mjs", () => ({
  EventBus: class {
    on(name: string, handler: (event?: unknown) => void) {
      mock.events.set(name, handler)
    }
    dispatch = mock.dispatch
  },
  PDFLinkService: class {
    setViewer() {}
    setDocument = mock.setLinkDocument
    goToDestination = mock.goToDestination
  },
  PDFFindController: class {},
  PDFSinglePageViewer: class {
    constructor() {
      mock.createViewer()
      return Object.assign(mock.viewer, {
        setDocument: mock.setDocument,
        firstPagePromise: Promise.resolve(),
        l10n: { destroy: async () => {} },
      })
    }
  },
}))

function setup(pages = 3) {
  const task = {
    promise: Promise.resolve({ numPages: pages }),
    destroy: mock.destroy,
    onPassword: (_submit: (password: string) => void, _reason: number) => {},
  }
  mock.getDocument.mockReturnValue(task)
  const controller = new AbortController()
  const options = {
    file: { arrayBuffer: async () => new ArrayBuffer(10) } as File,
    container: document.createElement("div"),
    signal: controller.signal,
    onChange: vi.fn(),
    onPassword: vi.fn(),
    onError: vi.fn(),
  }
  return { options, controller, task }
}
beforeEach(() => {
  vi.clearAllMocks()
  mock.loadViewerStyles.mockResolvedValue(undefined)
  mock.events.clear()
  mock.destroy.mockResolvedValue(undefined)
  mock.goToDestination.mockResolvedValue(undefined)
  mock.viewer.currentScaleValue = ""
})

test("waits for viewer styles before creating a viewer or PDF worker", async () => {
  const { options } = setup()
  let loaded!: () => void
  mock.loadViewerStyles.mockReturnValue(
    new Promise<void>((resolve) => {
      loaded = resolve
    })
  )
  const opening = openReader(options)
  await vi.waitFor(() => expect(mock.loadViewerStyles).toHaveBeenCalledOnce())
  expect(mock.createViewer).not.toHaveBeenCalled()
  expect(mock.getDocument).not.toHaveBeenCalled()
  loaded()
  const reader = await opening
  expect(mock.createViewer).toHaveBeenCalledOnce()
  reader.dispose()
})

test("forms supply accessible field names without replacing authored labels", async () => {
  const { options } = setup()
  const reader = await openReader({ ...options, prepareForm: async () => {} })
  const div = document.createElement("div")
  div.innerHTML = `
    <div class="annotationLayer">
      <section class="textWidgetAnnotation" title="Full name"><input name="name"></section>
      <section class="textWidgetAnnotation"><textarea name="Comments"></textarea></section>
      <section class="choiceWidgetAnnotation"><select name="choice" aria-labelledby="authored"></select></section>
    </div>
  `
  mock.events.get("annotationlayerrendered")!({ source: { div } })
  expect(div.querySelector("input")?.getAttribute("aria-label")).toBe(
    "Full name"
  )
  expect(div.querySelector("textarea")?.getAttribute("aria-label")).toBe(
    "Comments"
  )
  expect(div.querySelector("select")?.hasAttribute("aria-label")).toBe(false)
  reader.dispose()
})

test("does not allocate a viewer when styles fail to load", async () => {
  const { options } = setup()
  mock.loadViewerStyles.mockRejectedValue(new Error("Styles unavailable"))
  await expect(openReader(options)).rejects.toThrow("Styles unavailable")
  expect(mock.createViewer).not.toHaveBeenCalled()
  expect(mock.getDocument).not.toHaveBeenCalled()
})

test("cancels while waiting for styles without allocating PDF resources", async () => {
  const { options, controller } = setup()
  let loaded!: () => void
  mock.loadViewerStyles.mockReturnValue(
    new Promise<void>((resolve) => {
      loaded = resolve
    })
  )
  const opening = openReader(options)
  controller.abort()
  loaded()
  await expect(opening).rejects.toThrow(/abort/i)
  expect(mock.createViewer).not.toHaveBeenCalled()
  expect(mock.getDocument).not.toHaveBeenCalled()
})

test("wires the local viewer, navigation, search and password events", async () => {
  const { options, controller, task } = setup()
  const reader = await openReader(options)
  expect(mock.getDocument).toHaveBeenCalledWith(
    expect.objectContaining({
      data: expect.any(Uint8Array),
      useWorkerFetch: false,
      enableXfa: false,
      verbosity: 0,
    })
  )
  expect(options.onChange).toHaveBeenCalledWith({ total: 3, page: 1 })
  mock.events.get("pagesinit")!()
  expect(mock.viewer.currentScaleValue).toBe("page-width")
  mock.events.get("pagechanging")!({ pageNumber: 2 })
  mock.events.get("scalechanging")!({ scale: 1.25 })
  expect(options.onChange).toHaveBeenCalledWith({ page: 2 })
  expect(options.onChange).toHaveBeenCalledWith({ zoom: 125 })
  mock.events.get("updatefindmatchescount")!({
    matchesCount: { current: 1, total: 3 },
  })
  mock.events.get("updatefindcontrolstate")!({
    state: 3,
    matchesCount: { current: 0, total: 0 },
  })
  expect(options.onChange).toHaveBeenCalledWith({ searching: true })
  mock.events.get("updatefindcontrolstate")!({
    state: 0,
    matchesCount: { current: 2, total: 3 },
  })
  expect(options.onChange).toHaveBeenCalledWith({ searching: false })
  mock.events.get("pagerendered")!({})
  expect(options.onError).not.toHaveBeenCalled()
  mock.events.get("pagerendered")!({ error: new Error() })
  expect(options.onError).toHaveBeenCalledOnce()
  const submit = vi.fn()
  task.onPassword(submit, 1)
  expect(options.onPassword).toHaveBeenCalledWith(submit, false)
  task.onPassword(submit, 2)
  expect(options.onPassword).toHaveBeenCalledWith(submit, true)
  reader.page(2)
  expect(mock.viewer.currentPageNumber).toBe(2)
  reader.zoom(150)
  expect(mock.viewer.currentScale).toBe(1.5)
  reader.zoom("page-width")
  reader.find("word")
  expect(mock.dispatch).toHaveBeenLastCalledWith(
    "find",
    expect.objectContaining({ type: "", query: "word", findPrevious: false })
  )
  reader.find("word", true)
  expect(mock.dispatch).toHaveBeenLastCalledWith(
    "find",
    expect.objectContaining({ type: "again", findPrevious: true })
  )
  reader.find("")
  controller.abort()
  reader.dispose()
  mock.events.get("pagerendered")!({ error: new Error() })
  expect(options.onError).toHaveBeenCalledOnce()
  expect(mock.setDocument).toHaveBeenLastCalledWith(null)
  expect(mock.destroy).toHaveBeenCalledOnce()
})

test("opens PDFs above 1,000 pages and navigates to the last page", async () => {
  const { options } = setup(1001)
  const reader = await openReader(options)
  expect(options.onChange).toHaveBeenCalledWith({ total: 1001, page: 1 })
  reader.page(1001)
  expect(mock.viewer.currentPageNumber).toBe(1001)
  reader.dispose()
  expect(mock.destroy).toHaveBeenCalledOnce()
})

test("unloads corrupt PDFs instead of leaving workers alive", async () => {
  const broken = setup()
  broken.task.promise = Promise.reject(new Error("corrupt"))
  await expect(openReader(broken.options)).rejects.toThrow("corrupt")
  expect(mock.destroy).toHaveBeenCalledOnce()
})

test("handles a bookmark lookup rejected after its document closes", async () => {
  const { options } = setup()
  const reader = await openReader(options)
  let reject!: (error: Error) => void
  mock.goToDestination.mockReturnValue(
    new Promise<void>((_resolve, failed) => {
      reject = failed
    })
  )
  reader.destination("chapter-two")
  expect(mock.goToDestination).toHaveBeenCalledWith("chapter-two")
  reader.dispose()
  reject(new Error("Destination document was unloaded"))
  // Yield through the rejection checkpoint; Vitest fails on an unhandled one.
  await new Promise((resolve) => setTimeout(resolve, 0))
  expect(options.onError).not.toHaveBeenCalled()
})

test("cancels before allocation and while a document is loading", async () => {
  const canceled = setup()
  canceled.controller.abort()
  await expect(openReader(canceled.options)).rejects.toThrow(/abort/i)
  expect(mock.getDocument).not.toHaveBeenCalled()
  const pending = setup()
  let complete!: (value: { numPages: number }) => void
  pending.task.promise = new Promise((resolve) => {
    complete = resolve
  })
  const opening = openReader(pending.options)
  await vi.waitFor(() => expect(mock.getDocument).toHaveBeenCalledOnce())
  pending.controller.abort()
  complete({ numPages: 3 })
  await expect(opening).rejects.toThrow(/abort/i)
  expect(mock.destroy).toHaveBeenCalledOnce()
})

test("refreshes a page revealed after a collapsed mobile reading pane", async () => {
  let resized!: ResizeObserverCallback
  const original = globalThis.ResizeObserver
  globalThis.ResizeObserver = class {
    constructor(callback: ResizeObserverCallback) {
      resized = callback
    }
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  try {
    const { options } = setup()
    let width = 0
    Object.defineProperty(options.container, "clientWidth", {
      get: () => width,
    })
    Object.defineProperty(options.container, "clientHeight", { value: 400 })
    const reader = await openReader(options)
    mock.viewer.pdfDocument = {}
    resized([], {} as ResizeObserver)
    expect(mock.viewer.update).not.toHaveBeenCalled()
    width = 320
    reader.zoom("page-fit")
    resized([], {} as ResizeObserver)
    expect(mock.viewer.currentScaleValue).toBe("page-fit")
    expect(mock.viewer.update).toHaveBeenCalledOnce()
    reader.zoom(150)
    mock.viewer.currentScaleValue = "1.5"
    resized([], {} as ResizeObserver)
    expect(mock.viewer.update).toHaveBeenCalledTimes(2)
    reader.rotate()
    expect(mock.viewer.pagesRotation).toBe(90)
    reader.dispose()
  } finally {
    mock.viewer.pdfDocument = null
    globalThis.ResizeObserver = original
  }
})

test("mounts an already opened PDF while leaving the document owned by its caller", async () => {
  const { options, task } = setup(2)
  const pdf = { numPages: 2, loadingTask: task } as unknown as PDFDocumentProxy
  task.promise = Promise.resolve(pdf)
  const reader = await openReader({
    ...options,
    pdf,
    file: undefined,
    onPassword: undefined,
  })
  expect(mock.getDocument).not.toHaveBeenCalled()
  expect(mock.setDocument).toHaveBeenCalledWith(pdf)
  expect(options.onChange).toHaveBeenCalledWith({ total: 2, page: 1 })
  reader.dispose()
  expect(mock.setDocument).toHaveBeenLastCalledWith(null)
  expect(mock.destroy).not.toHaveBeenCalled()
})
