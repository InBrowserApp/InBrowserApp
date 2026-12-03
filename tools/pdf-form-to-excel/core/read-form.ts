import type { PDFName, PDFRadioGroup } from "pdf-lib"
import type { FieldValue, PdfResult } from "../types"

function readRadio(field: PDFRadioGroup, off: PDFName) {
  const value = field.acroField.getValue()
  if (value === off) return undefined
  // Keep option indices aligned when a widget has no on-state appearance.
  const index = field.acroField
    .getWidgets()
    .findIndex((widget) => widget.getOnValue() === value)
  return (
    field.acroField.getExportValues()?.[index]?.decodeText() ??
    value.decodeText()
  )
}

export async function readForm(file: File): Promise<PdfResult> {
  try {
    const {
      PDFDocument,
      PDFForm,
      PDFName,
      PDFTextField,
      PDFCheckBox,
      PDFRadioGroup,
      PDFDropdown,
      PDFOptionList,
    } = await import("pdf-lib")
    const pdf = await PDFDocument.load(await file.arrayBuffer())
    const acroForm = pdf.catalog.getAcroForm()
    if (!acroForm) return { state: "noFields" }

    const form = PDFForm.of(acroForm, pdf)
    if (form.hasXFA()) return { state: "xfa" }

    const fields = new Map<string, FieldValue>()
    const off = PDFName.of("Off")
    for (const field of form.getFields()) {
      let value: FieldValue
      if (field instanceof PDFTextField)
        value = field.acroField.getValue()?.decodeText()
      else if (field instanceof PDFCheckBox)
        value = field.acroField.getValue() !== off
      else if (field instanceof PDFRadioGroup) value = readRadio(field, off)
      else if (field instanceof PDFDropdown || field instanceof PDFOptionList)
        value = field.getSelected().join("\n") || undefined
      else continue
      fields.set(field.getName(), value)
    }
    return fields.size ? { state: "ready", fields } : { state: "noFields" }
  } catch {
    return { state: "unreadable" }
  }
}
