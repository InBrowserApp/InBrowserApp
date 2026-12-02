// @vitest-environment node

import { degrees, PDFDocument, PDFHexString, PDFName, PDFNumber } from "pdf-lib"
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs"
import { expect, test } from "vitest"
import { buildForm } from "./pdf"
import type { DraftField, FieldKind, Widget } from "./types"

function field(
  id: number,
  kind: FieldKind,
  name: string,
  widgets: Widget[]
): DraftField {
  return {
    id,
    kind,
    name,
    widgets,
    label: "填写 " + name,
    required: true,
    multiline: true,
    choices: "北京\n大阪\nالرياض",
  }
}

test("exports editable widgets while retaining existing fields and rotated page geometry", async () => {
  const original = await PDFDocument.create()
  const first = original.addPage([480, 650])
  first.drawText("Trail access request")
  const existing = original.getForm().createTextField("existing")
  existing.addToPage(first)
  existing.setText("REQ-347")
  const second = original.addPage([360, 550])
  const unit = PDFName.of("UserUnit")
  second.node.set(unit, PDFNumber.of(2.5))
  second.setRotation(degrees(270))
  second.setCropBox(30, 25, 290, 490)
  const bytes = new Uint8Array(await original.save())
  const file = new File([bytes], "form.pdf", { type: "application/pdf" })
  const widget: Widget = {
    id: 1,
    page: 2,
    box: { left: 18, top: 41, width: 32, height: 7 },
    value: "",
  }
  const drafts = [
    field(1, "text", "name", [widget]),
    field(2, "checkbox", "request-updates", [{ ...widget, id: 2, page: 1 }]),
    field(3, "dropdown", "office", [{ ...widget, id: 3, page: 1 }]),
    field(4, "radio", "travel", [
      { ...widget, id: 4, page: 1, value: "徒歩" },
      { ...widget, id: 5, page: 2, value: "自転車" },
    ]),
  ]
  const task = getDocument({ data: bytes.slice(), verbosity: 0 })
  try {
    const pdf = await task.promise
    const blob = await buildForm(
      file,
      pdf,
      drafts,
      new AbortController().signal
    )
    const output = await PDFDocument.load(await blob.arrayBuffer())
    const form = output.getForm()
    expect(form.getTextField("existing").getText()).toBe("REQ-347")
    expect(form.getTextField("name").isRequired()).toBe(true)
    expect(form.getTextField("name").isMultiline()).toBe(true)
    expect(
      form.getTextField("name").acroField.getDefaultAppearance()
    ).toContain("/Helvetica 0 Tf")
    expect(
      form.getDropdown("office").acroField.getDefaultAppearance()
    ).toContain("/Helvetica 0 Tf")
    expect(form.getCheckBox("request-updates").isChecked()).toBe(false)
    expect(form.getDropdown("office").getOptions()).toEqual([
      "北京",
      "大阪",
      "الرياض",
    ])
    expect(form.getRadioGroup("travel").getOptions()).toEqual([
      "徒歩",
      "自転車",
    ])
    const labels = form
      .getRadioGroup("travel")
      .acroField.getWidgets()
      .map((item) =>
        item.dict.lookup(PDFName.of("TU"), PDFHexString).decodeText()
      )
    expect(labels).toEqual(["填写 travel · 徒歩", "填写 travel · 自転車"])
    expect(output.getPage(1).node.lookup(unit, PDFNumber).asNumber()).toBe(2.5)
    expect(output.getPage(1).getRotation().angle).toBe(270)
    const rendered = (await pdf.getPage(2)).getViewport({ scale: 1 })
    const placement = form
      .getTextField("name")
      .acroField.getWidgets()[0]!
      .getRectangle()
    const rect = [
      rendered.convertToViewportPoint(placement.x, placement.y),
      rendered.convertToViewportPoint(
        placement.x + placement.width,
        placement.y + placement.height
      ),
    ]
    expect(
      (Math.min(rect[0]![0]!, rect[1]![0]!) * 100) / rendered.width
    ).toBeCloseTo(18)
    expect(
      (Math.min(rect[0]![1]!, rect[1]![1]!) * 100) / rendered.height
    ).toBeCloseTo(41)
  } finally {
    await task.destroy()
  }
})
