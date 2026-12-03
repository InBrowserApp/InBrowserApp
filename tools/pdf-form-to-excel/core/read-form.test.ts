import { PDFArray, PDFDocument, PDFName } from "pdf-lib"
import { expect, test } from "vitest"
import { readForm } from "./read-form"

async function pdfFile(pdf: PDFDocument) {
  const bytes = new Uint8Array(
    await pdf.save({ updateFieldAppearances: false })
  )
  return new File([bytes], "response.pdf")
}

test("reads only supported fields using their complete names and values", async () => {
  const pdf = await PDFDocument.create()
  const page = pdf.addPage()
  const form = pdf.getForm()
  form.createTextField("Vendor.ID").setText("00124")
  form.createTextField("Vendor.Blank").enableRichFormatting()
  const approved = form.createCheckBox("Approved")
  approved.addToPage(page)
  approved.check()
  approved.acroField.getWidgets()[0]!.dict.delete(PDFName.of("AP"))
  form.createCheckBox("Follow-up")
  const tiers = form.createRadioGroup("Tier")
  tiers.addOptionToPage("Standard", page)
  tiers.addOptionToPage("Priority", page)
  tiers.select("Priority")
  tiers.acroField.getWidgets()[0]!.dict.delete(PDFName.of("AP"))
  form.createRadioGroup("Unselected")
  const noAppearance = form.createRadioGroup("Stored state")
  noAppearance.addOptionToPage("Not available", page)
  noAppearance.select("Not available")
  noAppearance.acroField.getWidgets()[0]!.dict.delete(PDFName.of("AP"))
  const noExportValues = form.createRadioGroup("No export label")
  noExportValues.addOptionToPage("Original", page)
  noExportValues.select("Original")
  noExportValues.acroField.dict.delete(PDFName.of("Opt"))
  const dropdown = form.createDropdown("Region")
  dropdown.setOptions(["North", "South"])
  dropdown.select("South")
  const list = form.createOptionList("Services")
  list.setOptions(["Delivery", "Installation", "Support"])
  list.enableMultiselect()
  list.select(["Delivery", "Support"])
  form.createOptionList("Backups")
  form.createButton("Submit")
  expect(await readForm(await pdfFile(pdf))).toEqual({
    state: "ready",
    fields: new Map<string, string | boolean | undefined>([
      ["Vendor.ID", "00124"],
      ["Vendor.Blank", undefined],
      ["Approved", true],
      ["Follow-up", false],
      ["Tier", "Priority"],
      ["Unselected", undefined],
      ["Stored state", "0"],
      ["No export label", "0"],
      ["Region", "South"],
      ["Services", "Delivery\nSupport"],
      ["Backups", undefined],
    ]),
  })
})

test("distinguishes plain or button-only PDFs, XFA, and unreadable input", async () => {
  const pdf = await PDFDocument.create()
  pdf.addPage()
  expect(await readForm(await pdfFile(pdf))).toEqual({ state: "noFields" })
  const form = pdf.getForm()
  form.createButton("Submit")
  expect(await readForm(await pdfFile(pdf))).toEqual({ state: "noFields" })
  form.acroForm.dict.set(PDFName.of("XFA"), PDFArray.withContext(pdf.context))
  expect(await readForm(await pdfFile(pdf))).toEqual({ state: "xfa" })
  expect(await readForm(new File(["broken"], "broken.pdf"))).toEqual({
    state: "unreadable",
  })
})
