import {
  openEditablePdf,
  renderEditablePage,
} from "@workspace/pdf-reader/editing"
import {
  degrees,
  PDFDocument,
  PDFHexString,
  PDFName,
  rgb,
  rotateRectangle,
} from "pdf-lib"
import type { PDFField, PDFForm, PDFPage } from "pdf-lib"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { choices } from "./fields"
import type { Box, DraftField, PageView } from "./types"

export async function readFormSource(file: File, signal: AbortSignal) {
  const pdf = await openEditablePdf(file, signal)
  const { info } = await pdf.getMetadata()
  if ((info as { IsXFAPresent?: boolean }).IsXFAPresent)
    throw new Error("Expected a standard PDF form")
  const existing = [...((await pdf.getFieldObjects())?.keys() ?? [])]
  signal.throwIfAborted()
  return { file, pdf, existing }
}

export async function showPage(
  pdf: PDFDocumentProxy,
  number: number,
  signal: AbortSignal
) {
  return renderEditablePage(await pdf.getPage(number), signal)
}

function widgetPlacement(box: Box, view: PageView) {
  const [x1, y1] = view.convertToPdfPoint(
    (box.left * view.width) / 100,
    (box.top * view.height) / 100
  )
  const [x2, y2] = view.convertToPdfPoint(
    ((box.left + box.width) * view.width) / 100,
    ((box.top + box.height) * view.height) / 100
  )
  const rotation = view.rotation
  const turned = rotation % 180 !== 0
  const physicalWidth = Math.abs(x2 - x1)
  const physicalHeight = Math.abs(y2 - y1)
  const width = turned ? physicalHeight : physicalWidth
  const height = turned ? physicalWidth : physicalHeight
  const border = Math.min(0.8, width / 5, height / 5)
  // pdf-lib rotates its widget from the anchor and includes the border in its
  // bounds. Invert that offset to match the preview rectangle.
  const origin = rotateRectangle(
    { x: 0, y: 0, width, height },
    border,
    rotation
  )
  return {
    x: Math.min(x1!, x2!) - origin.x,
    y: Math.min(y1!, y2!) - origin.y,
    width: width - border,
    height: height - border,
    rotate: degrees(rotation),
    borderWidth: border,
    borderColor: rgb(0.32, 0.42, 0.59),
    backgroundColor: rgb(1, 1, 1),
  }
}

function addField(
  form: PDFForm,
  pages: PDFPage[],
  draft: DraftField,
  views: ReadonlyMap<number, PageView>
): PDFField {
  const name = draft.name.trim()
  if (draft.kind === "radio") {
    const group = form.createRadioGroup(name)
    for (const { page, box, value } of draft.widgets) {
      group.addOptionToPage(
        value.trim(),
        pages[page - 1]!,
        widgetPlacement(box, views.get(page)!)
      )
    }
    return group
  }
  const { page, box } = draft.widgets[0]!
  const target = pages[page - 1]!
  const placement = widgetPlacement(box, views.get(page)!)
  if (draft.kind === "checkbox") {
    const field = form.createCheckBox(name)
    field.addToPage(target, placement)
    return field
  }
  if (draft.kind === "dropdown") {
    const field = form.createDropdown(name)
    field.addOptions(choices(draft.choices))
    field.addToPage(target, placement)
    field.setFontSize(0)
    return field
  }
  const field = form.createTextField(name)
  if (draft.multiline) field.enableMultiline()
  field.addToPage(target, placement)
  field.setFontSize(0)
  return field
}

export async function buildForm(
  file: File,
  source: Pick<PDFDocumentProxy, "getPage">,
  drafts: DraftField[],
  signal: AbortSignal
) {
  const document = await PDFDocument.load(await file.arrayBuffer(), {
    updateMetadata: false,
  })
  const views = new Map<number, PageView>()
  const pages = document.getPages()
  const form = document.getForm()
  const alternateName = PDFName.of("TU")
  for (const draft of drafts) {
    signal.throwIfAborted()
    for (const { page } of draft.widgets) {
      if (!views.has(page)) {
        views.set(page, (await source.getPage(page)).getViewport({ scale: 1 }))
      }
    }
    const field = addField(form, pages, draft, views)
    const label = draft.label.trim() || draft.name.trim()
    field.acroField.dict.set(alternateName, PDFHexString.fromText(label))
    for (const [index, widget] of field.acroField.getWidgets().entries()) {
      const name =
        draft.kind === "radio"
          ? `${label} · ${draft.widgets[index]!.value.trim()}`
          : label
      widget.dict.set(alternateName, PDFHexString.fromText(name))
    }
    if (draft.required) field.enableRequired()
  }
  const bytes = await document.save({ updateFieldAppearances: false })
  signal.throwIfAborted()
  return new Blob([new Uint8Array(bytes)], { type: "application/pdf" })
}
