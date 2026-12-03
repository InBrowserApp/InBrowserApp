import type { FieldValue, PdfResult } from "../types"

export async function readForm(file: File): Promise<PdfResult> {
  try {
    const {
      PDFDocument,
      PDFForm,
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
    for (const field of form.getFields()) {
      let value: FieldValue
      if (field instanceof PDFTextField) value = field.getText()
      else if (field instanceof PDFCheckBox) value = field.isChecked()
      else if (field instanceof PDFRadioGroup) value = field.getSelected()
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
