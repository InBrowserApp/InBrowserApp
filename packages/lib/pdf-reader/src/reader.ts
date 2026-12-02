import {
  AnnotationEditorType,
  AnnotationMode,
  PasswordResponses,
} from "pdfjs-dist"
import { openPdfDocument } from "./document"
import { readOutline, renderThumbnail } from "./navigation"
import { loadViewerStyles } from "./viewer-styles"
import type { AnnotationEditorUIManager, PDFDocumentProxy } from "pdfjs-dist"
import type { Reader, ReaderAnnotationState, ReaderState } from "./types"

type Options = (
  | {
      file: Blob
      pdf?: never
      onPassword: (
        submit: (password: string) => void,
        incorrect: boolean
      ) => void
    }
  | { file?: never; pdf: PDFDocumentProxy; onPassword?: never }
) & {
  container: HTMLDivElement
  signal: AbortSignal
  onChange: (state: Partial<ReaderState>) => void
  onError: () => void
  prepareForm?: (document: PDFDocumentProxy) => Promise<void>
  editor?: {
    modes: readonly number[]
    onChange: (state: Partial<ReaderAnnotationState>) => void
    onParams: (parameters: [number, unknown][]) => void
  }
}

export async function openReader({
  file,
  pdf: preloaded,
  container,
  signal: callerSignal,
  onChange,
  onPassword,
  onError,
  prepareForm,
  editor,
}: Options): Promise<Reader> {
  callerSignal.throwIfAborted()
  const lifetime = new AbortController()
  const signal = AbortSignal.any([callerSignal, lifetime.signal])
  // pdf_viewer reads pdfjsLib from the core module's initialized global.
  const [{ EventBus, PDFSinglePageViewer, PDFLinkService, PDFFindController }] =
    await Promise.all([
      import("pdfjs-dist/web/pdf_viewer.mjs"),
      loadViewerStyles(),
    ])
  signal.throwIfAborted()
  const data = file && new Uint8Array(await file.arrayBuffer())
  signal.throwIfAborted()
  const bus = new EventBus()
  const links = new PDFLinkService({
    eventBus: bus,
    externalLinkTarget: 2,
    externalLinkRel: "noopener noreferrer",
  })
  const find = new PDFFindController({ eventBus: bus, linkService: links })
  const options = {
    container,
    eventBus: bus,
    linkService: links,
    findController: find,
    annotationMode: prepareForm
      ? AnnotationMode.ENABLE_FORMS
      : AnnotationMode.ENABLE,
    ...(prepareForm
      ? { annotationEditorMode: AnnotationEditorType.DISABLE }
      : editor
        ? {
            annotationEditorMode: AnnotationEditorType.NONE,
            annotationEditorHighlightColors:
              "yellow=#fff066,green=#b2ef9f,blue=#a4d6ff,pink=#ffc8df,red=#ff9797",
          }
        : {}),
    maxCanvasPixels: 16_000_000,
    maxCanvasDim: 8192,
    enableAutoLinking: false,
    abortSignal: signal,
  }
  const viewer = new PDFSinglePageViewer(options)
  const resize = new ResizeObserver(() => {
    if (
      !container.clientWidth ||
      !container.clientHeight ||
      !viewer.pdfDocument
    )
      return
    const fit = viewer.currentScaleValue
    if (["page-width", "page-fit"].includes(fit)) viewer.currentScaleValue = fit
    // Reopening a mobile overview can reveal a page selected while hidden.
    // An unchanged fit scale does not itself restart PDF.js's render queue.
    viewer.update()
  })
  resize.observe(container)
  links.setViewer(viewer)
  const task = preloaded?.loadingTask ?? openPdfDocument(data!)
  let disposed = false
  const dispose = () => {
    if (disposed) return
    disposed = true
    // PDF.js supports null for unloading, though its declaration omits it.
    viewer.setDocument(null!)
    links.setDocument(null)
    resize.disconnect()
    lifetime.abort()
    void viewer.l10n?.destroy().catch(() => {})
    if (!preloaded) void task.destroy().catch(() => {})
  }
  signal.addEventListener("abort", dispose, { once: true })
  bus.on("pagesinit", () => {
    viewer.currentScaleValue = editor ? "page-fit" : "page-width"
  })
  bus.on("pagechanging", ({ pageNumber }: { pageNumber: number }) =>
    onChange({ page: pageNumber })
  )
  bus.on("scalechanging", ({ scale }: { scale: number }) =>
    onChange({ zoom: Math.round(scale * 100) })
  )
  const matches = ({
    matchesCount,
  }: {
    matchesCount: { current: number; total: number }
  }) => {
    onChange({ current: matchesCount.current, matches: matchesCount.total })
  }
  bus.on("updatefindmatchescount", matches)
  bus.on(
    "updatefindcontrolstate",
    (event: {
      state: number
      matchesCount: { current: number; total: number }
    }) => {
      matches(event)
      onChange({ searching: event.state === 3 })
    }
  )
  bus.on("pagerendered", ({ error }: { error?: unknown }) => {
    if (error && !signal.aborted) onError()
  })
  let annotationManager: AnnotationEditorUIManager | undefined
  if (editor) {
    bus.on(
      "annotationeditoruimanager",
      ({ uiManager }: { uiManager: AnnotationEditorUIManager }) => {
        annotationManager = uiManager
      }
    )
    bus.on(
      "switchannotationeditormode",
      (event: {
        mode: number
        editId?: string
        mustEnterInEditMode?: boolean
      }) => {
        if (editor.modes.includes(event.mode))
          viewer.annotationEditorMode = event
      }
    )
    bus.on("annotationeditormodechanged", ({ mode }: { mode: number }) =>
      editor.onChange({ mode })
    )
    bus.on(
      "editingstateschanged",
      ({
        details,
      }: {
        details: {
          hasSomethingToUndo: boolean
          hasSomethingToRedo: boolean
          hasSelectedEditor: boolean
        }
      }) => {
        editor.onChange({
          canUndo: details.hasSomethingToUndo,
          canRedo: details.hasSomethingToRedo,
          hasSelection: details.hasSelectedEditor,
        })
      }
    )
    bus.on(
      "annotationeditorparamschanged",
      ({ details }: { details: [number, unknown][] }) =>
        editor.onParams(details)
    )
  }
  if (prepareForm) {
    bus.on(
      "annotationlayerrendered",
      ({ source }: { source: { div: HTMLElement } }) => {
        const fields = source.div.querySelectorAll<HTMLInputElement>(
          ".annotationLayer :is(input[name], textarea[name], select[name])"
        )
        for (const field of fields) {
          if (field.matches("[aria-label], [aria-labelledby]")) continue
          const label = field.closest("section")?.title || field.name
          if (label) field.setAttribute("aria-label", label)
        }
      }
    )
  }
  if (onPassword) {
    task.onPassword = (submit: (password: string) => void, reason: number) =>
      onPassword(submit, reason === PasswordResponses.INCORRECT_PASSWORD)
  }
  let document: PDFDocumentProxy
  try {
    document = await task.promise
    signal.throwIfAborted()
    if (prepareForm) {
      await prepareForm(document)
      signal.throwIfAborted()
    }
    links.setDocument(document)
    viewer.setDocument(document)
    await viewer.firstPagePromise
    signal.throwIfAborted()
    if (editor && !annotationManager)
      throw new Error("PDF annotation editor unavailable")
    onChange({ total: document.numPages, page: 1 })
  } catch (error) {
    dispose()
    throw error
  }
  let query = ""
  return {
    page: (page) => {
      viewer.currentPageNumber = page
    },
    zoom: (scale) => {
      if (typeof scale === "string") viewer.currentScaleValue = scale
      else viewer.currentScale = scale / 100
    },
    find: (nextQuery, previous = false) => {
      onChange({
        query: nextQuery,
        searching: Boolean(nextQuery),
        current: 0,
        matches: 0,
      })
      bus.dispatch("find", {
        source: viewer,
        type: query === nextQuery ? "again" : "",
        query: nextQuery,
        caseSensitive: false,
        entireWord: false,
        highlightAll: true,
        findPrevious: previous,
        matchDiacritics: false,
      })
      query = nextQuery
    },
    rotate: () => {
      viewer.pagesRotation = (viewer.pagesRotation + 90) % 360
    },
    outline: () => readOutline(document),
    destination: (destination) => {
      // A bookmark lookup can finish after its document has been unloaded.
      void links.goToDestination(destination).catch(() => {})
    },
    thumbnail: (page, canvas, thumbnailSignal) =>
      renderThumbnail(
        document,
        page,
        canvas,
        AbortSignal.any([signal, thumbnailSignal])
      ),
    editor: annotationManager && {
      setMode: (mode, isFromKeyboard) => {
        viewer.annotationEditorMode = { mode, isFromKeyboard }
      },
      setParameter: (type, value) =>
        bus.dispatch("switchannotationeditorparams", {
          source: viewer,
          type,
          value,
        }),
      act: (name) => bus.dispatch("editingaction", { source: viewer, name }),
      commit: () => annotationManager!.commitOrRemove(),
    },
    dispose,
  }
}
