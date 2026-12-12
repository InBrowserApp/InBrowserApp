import { useMemo, useRef, useState } from "react"

import { toErrorCode, toPdfErrorMessage, toRangeErrorMessage } from "./errors"
import { usePdfDragDrop } from "./use-pdf-drag"
import type { Bookmark } from "@workspace/pdf-reader/bookmarks"
import { bookmarkLevels, chapterFiles } from "../core/chapters"
import { useSplitOutput } from "./use-split-output"
import {
  createEvenPageList,
  createOddPageList,
  createPageList,
  formatPagesToRanges,
  parsePageRanges,
} from "../core/page-ranges"
import { inspectPdfFile, isPdfFile } from "../core/pdf-document"

import type { PdfSplitterMessages } from "./types"
import type { SplitMultipleMode, SplitOutputMode } from "../core/pdf-document"

function usePdfSplitter(messages: PdfSplitterMessages) {
  const loadTokenRef = useRef(0)
  const lastInteractedPageRef = useRef<number | null>(null)

  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [rangeInput, setRangeInput] = useState("")
  const [rangeErrorCode, setRangeErrorCode] = useState("")
  const [selectedPages, setSelectedPages] = useState<readonly number[]>([])
  const [outputMode, setOutputMode] = useState<SplitOutputMode>("single")
  const [multipleMode, setMultipleMode] = useState<SplitMultipleMode>("ranges")
  const [isLoadingDocument, setIsLoadingDocument] = useState(false)
  const output = useSplitOutput(messages)
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const [level, setLevel] = useState<number | null>(null)
  const levels = useMemo(() => bookmarkLevels(bookmarks), [bookmarks])
  const chapters = useMemo(
    () =>
      level === null
        ? null
        : chapterFiles(bookmarks, level, pageCount, messages),
    [bookmarks, level, pageCount, messages]
  )
  const [error, setError] = useState("")
  const { clearDragState, dragHandlers, isDraggingOver } = usePdfDragDrop(
    (file) => {
      void selectFile(file)
    }
  )

  function resetDocumentState() {
    lastInteractedPageRef.current = null
    setPageCount(0)
    setBookmarks([])
    setLevel(null)
    setRangeInput("")
    setRangeErrorCode("")
    setSelectedPages([])
    setOutputMode("single")
    setMultipleMode("ranges")
    output.reset()
  }

  function clearFile() {
    loadTokenRef.current += 1
    clearDragState()
    setIsLoadingDocument(false)
    setSelectedFile(null)
    setError("")
    resetDocumentState()
  }

  function setSelection(nextPages: readonly number[], updateRange = true) {
    const normalizedPages = [...new Set(nextPages)].sort(
      (left, right) => left - right
    )

    setSelectedPages(normalizedPages)

    if (updateRange) {
      setRangeInput(formatPagesToRanges(normalizedPages))
    }

    setRangeErrorCode("")
    output.reset()
  }

  async function selectFile(file: File | null) {
    clearDragState()

    if (!file) {
      return
    }

    if (!isPdfFile(file)) {
      clearFile()
      setError(messages.unsupportedFile)
      return
    }

    const loadToken = (loadTokenRef.current += 1)
    resetDocumentState()
    setSelectedFile(file)
    setIsLoadingDocument(true)
    setError("")

    try {
      const inspection = await inspectPdfFile(file)

      if (loadToken !== loadTokenRef.current) {
        return
      }

      const allPages = createPageList(inspection.pageCount)
      setPageCount(inspection.pageCount)
      setBookmarks(inspection.bookmarks)
      setSelection(allPages)
    } catch (inspectionError) {
      if (loadToken !== loadTokenRef.current) {
        return
      }

      setSelectedFile(null)
      setError(toPdfErrorMessage(inspectionError, messages))
      resetDocumentState()
    } finally {
      if (loadToken === loadTokenRef.current) {
        setIsLoadingDocument(false)
      }
    }
  }

  function handleRangeInputChange(value: string) {
    setRangeInput(value)
    output.reset()

    if (!value.trim()) {
      setSelectedPages([])
      setRangeErrorCode("")
      return
    }

    try {
      const parsed = parsePageRanges(value, pageCount)
      setSelectedPages(parsed.pagesInOrder)
      setRangeErrorCode("")
    } catch (rangeError) {
      setSelectedPages([])
      setRangeErrorCode(toErrorCode(rangeError))
    }
  }

  function togglePage(page: number, useRange: boolean) {
    const nextSelection = new Set(selectedPages)

    if (useRange && lastInteractedPageRef.current !== null) {
      const start = Math.min(lastInteractedPageRef.current, page)
      const end = Math.max(lastInteractedPageRef.current, page)

      for (let current = start; current <= end; current += 1) {
        nextSelection.add(current)
      }
    } else if (nextSelection.has(page)) {
      nextSelection.delete(page)
    } else {
      nextSelection.add(page)
    }

    lastInteractedPageRef.current = page
    setSelection([...nextSelection])
  }

  function handleOutputModeChange(mode: SplitOutputMode) {
    setOutputMode(mode)
    output.reset()
  }

  function handleMultipleModeChange(mode: SplitMultipleMode) {
    setMultipleMode(mode)
    output.reset()
  }

  function changeLevel(next: number | null) {
    setLevel(next)
    output.reset()
  }

  function generateResult() {
    if (!selectedFile || output.isGenerating) return
    if (chapters) {
      const segments = chapters.map(({ start, end }) =>
        Array.from({ length: end - start + 1 }, (_, i) => start + i)
      )
      return output.generate(selectedFile, {
        outputMode: "multiple",
        multipleMode: "ranges",
        pages: [],
        segments,
        segmentNames: chapters.map((chapter) => chapter.name),
      })
    }

    let parsed

    try {
      parsed = parsePageRanges(rangeInput, pageCount)
      setRangeErrorCode("")
    } catch (rangeError) {
      setRangeErrorCode(toErrorCode(rangeError))
      return
    }

    return output.generate(selectedFile, {
      outputMode,
      multipleMode,
      pages: parsed.pagesInOrder,
      segments: parsed.segments,
    })
  }

  const canGenerate = Boolean(
    selectedFile &&
    pageCount > 0 &&
    selectedPages.length > 0 &&
    !rangeErrorCode &&
    !isLoadingDocument &&
    !output.isGenerating
  )

  return {
    actions: {
      changeLevel,
      clearFile,
      generateResult,
      handleDragEnter: dragHandlers.handleDragEnter,
      handleDragLeave: dragHandlers.handleDragLeave,
      handleDragOver: dragHandlers.handleDragOver,
      handleDrop: dragHandlers.handleDrop,
      handleMultipleModeChange,
      handleOutputModeChange,
      handleRangeInputChange,
      selectAll: () => setSelection(createPageList(pageCount)),
      selectEven: () => setSelection(createEvenPageList(pageCount)),
      selectFile,
      selectOdd: () => setSelection(createOddPageList(pageCount)),
      setSelection,
      togglePage,
    },
    state: {
      canGenerate,
      chapters,
      levels,
      level,
      error: error || output.error,
      isDraggingOver,
      isGenerating: output.isGenerating,
      isLoadingDocument,
      multipleMode,
      outputMode,
      pageCount,
      rangeError: rangeErrorCode
        ? toRangeErrorMessage(rangeErrorCode, messages)
        : "",
      rangeInput,
      result: output.result,
      selectedFile,
      selectedPages,
    },
  }
}

export { usePdfSplitter }
